const Joi = require("joi");

exports.listingSchema = Joi.object({
  title: Joi.string().required(),
  price: Joi.number().required(),
  category: Joi.string().required(),
  location: Joi.string().required()
});
