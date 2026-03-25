const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET);

module.exports = async function (context, req) {
  const products = await stripe.products.list({
    active: true,
    expand: ['data.default_price']
  });

  const result = products.data.map(p => ({
    name: p.name,
    description: p.description,
    price: p.default_price.unit_amount / 100,
    priceId: p.default_price.id
  }));

  context.res = { body: result };
};