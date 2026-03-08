const Order = require('../models/Order');
const Item = require('../models/Item');

const mapOrderData = (data) => ({
  orderId: data.numeroPedido,
  value: data.valorTotal,
  creationDate: new Date(data.dataCriacao),
  items: data.items.map((item) => ({
    productId: Number(item.idItem),
    quantity: item.quantidadeItem,
    price: item.valorItem,
  })),
});

exports.createOrder = async (req, res) => {
  const t = await Order.sequelize.transaction();
  try {
    const mappedData = mapOrderData(req.body);
    const order = await Order.create(
      { ...mappedData, Items: mappedData.items },
      { include: [Item], transaction: t }
    );
    await t.commit();
    res.status(201).json({ message: 'Pedido criado com sucesso!', order });
  } catch (err) {
    await t.rollback();
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar pedido.' });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({
      where: { orderId: req.params.orderId },
      include: Item,
    });
    if (!order) return res.status(404).json({ error: 'Pedido não encontrado.' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar pedido.' });
  }
};