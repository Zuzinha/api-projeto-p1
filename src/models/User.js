class User {
  /** @type {number} */ id;
  /** @type {string} */ name;
  /** @type {string} */ email;
  /** @type {string} */ password;
  /** @type {string | null} */ recoverPassword;
  /** @type {number} */ situationId;
  /** @type {Date} */ createdAt;
  /** @type {Date} */ updatedAt;
}

module.exports = User;
