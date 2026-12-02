

const mongoose = require('mongoose');
const Counter = require('./Counter');

/**
 * Formats a numeric sequence into a padded property reference code (e.g. 6 -> "PR-006").
 */
function formatReference(seq) {
  return `PR-${String(seq).padStart(3, '0')}`;
}

const propertySchema = new mongoose.Schema({
  reference: { type: String, unique: true },
  slug: { type: String, unique: true },
  title: { type: String, required: true },
  listingType: { type: String, enum: ['sale', 'rent'], default: 'sale' },
  propertyType: { type: String, default: 'apartment' },
  constructionStatus: { type: String, default: 'Ready to move' },
  furnishing: { type: String, default: 'Unfurnished' },
  price: { type: Number, required: true },
  location: { type: String },
  bedrooms: { type: Number },
  bathrooms: { type: Number },
  parking: { type: Number },
  areaSqft: { type: Number },
  description: { type: String },
  amenities: [String],
  featured: { type: Boolean, default: false },
  isPremium: { type: Boolean, default: false },
  showOnWebsite: { type: Boolean, default: false },
  images: [{ url: String, publicId: String, isCover: Boolean }],
  status: { type: String, default: 'draft' }
}, { timestamps: true });

// Auto-generate reference number like PR-001
propertySchema.pre('save', async function(next) {
  if (this.isNew) {
    try {
      const counter = await Counter.findOneAndUpdate(
        { _id: 'propertyReference' },
        { $inc: { seq: 1 } },
        { new: true, upsert: true }
      );
      this.reference = formatReference(counter.seq);
    } catch (error) {
      return next(error);
    }
  }
  
  if (this.isModified('title')) {
    // Basic slug generation
    this.slug = this.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now().toString().slice(-4);
  }
  
  next();
});

const Property = mongoose.model('Property', propertySchema);

/**
 * Reassigns sequential PR-XXX references in chronological order and syncs the counter
 * so deleting a property closes gaps and subsequent properties stay in order.
 */
Property.resequenceReferences = async function resequenceReferences() {
  const properties = await Property.find({}, '_id reference')
    .sort({ createdAt: 1, _id: 1 })
    .lean();

  const updates = [];
  properties.forEach((prop, index) => {
    const expectedRef = formatReference(index + 1);
    if (prop.reference !== expectedRef) {
      updates.push({ id: prop._id, expectedRef });
    }
  });

  if (updates.length > 0) {
    // Two-phase bulkWrite prevents E11000 duplicate-key errors on the unique reference index.
    await Property.bulkWrite(
      updates.map(({ id }) => ({
        updateOne: {
          filter: { _id: id },
          update: { $set: { reference: `TEMP-${id.toString()}` } }
        }
      }))
    );

    await Property.bulkWrite(
      updates.map(({ id, expectedRef }) => ({
        updateOne: {
          filter: { _id: id },
          update: { $set: { reference: expectedRef } }
        }
      }))
    );
  }

  await Counter.findOneAndUpdate(
    { _id: 'propertyReference' },
    { $set: { seq: properties.length } },
    { upsert: true }
  );
};

module.exports = Property;
