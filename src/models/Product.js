class Product {
  /** @type {number} */ id;
  /** @type {string} */ name;
  /** @type {string} */ slug;
  /** @type {string} */ description;
  /** @type {number} */ price;
  /** @type {number} */ productSituationId;
  /** @type {number} */ productCategoryId;
  /** @type {Date} */ createdAt;
  /** @type {Date} */ updatedAt;
}

module.exports = Product;
