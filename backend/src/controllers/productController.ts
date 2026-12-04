// Quyen-code
import Product from '../models/Product';
import Shop from '../models/Shop';
import asyncHandler from '../utils/asyncHandler';
import { HttpError } from '../utils/HttpError';
import { escapeRegex, pagedResult, paging, param, query } from '../utils/shopHelpers';


// Quyen-code: bắt đầu
const pick = (body: Record<string, unknown>) => {
  const { name, description, price, stock, image, category, active } = body;
  const data: Record<string, unknown> = { name, description, price, stock, image, category, active };
  Object.keys(data).forEach((k) => data[k] === undefined && delete data[k]);
  return data;
};

export const sellerList = asyncHandler(async (req, res) => {
  const { page, limit } = paging(req, 8);
  const filter: Record<string, any> = { shop: req.shop!._id };
  const q = query(req).q;
  if (q) filter.name = { $regex: escapeRegex(q), $options: 'i' };
  const [items, total] = await Promise.all([
    Product.find(filter)
      .populate('category', 'name icon')
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(limit),
    Product.countDocuments(filter),
  ]);
  res.json(pagedResult(items, total, page, limit));
});

export const sellerCreate = asyncHandler(async (req, res) => {
  const product = await Product.create({ ...pick(req.body), shop: req.shop!._id });
  res.status(201).json(await product.populate('category', 'name icon'));
});

export const sellerUpdate = asyncHandler(async (req, res) => {
  const product = await Product.findOneAndUpdate({ _id: param(req, 'id'), shop: req.shop!._id }, pick(req.body), {
    returnDocument: 'after',
    runValidators: true,
  }).populate('category', 'name icon');
  if (!product) throw new HttpError(404, 'Không tìm thấy sản phẩm trong cửa hàng của bạn');
  res.json(product);
});

export const sellerDelete = asyncHandler(async (req, res) => {
  const product = await Product.findOneAndDelete({ _id: param(req, 'id'), shop: req.shop!._id });
  if (!product) throw new HttpError(404, 'Không tìm thấy sản phẩm trong cửa hàng của bạn');
  res.status(204).end();
});

export const adminList = asyncHandler(async (req, res) => {
  const { page, limit } = paging(req, 10);
  const { q, shop } = query(req);
  const filter: Record<string, any> = {};
  if (shop) filter.shop = shop;
  if (q) filter.name = { $regex: escapeRegex(q), $options: 'i' };
  const [items, total] = await Promise.all([
    Product.find(filter)
      .populate('category', 'name')
      .populate('shop', 'name status')
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(limit),
    Product.countDocuments(filter),
  ]);
  res.json(pagedResult(items, total, page, limit));
});

export const adminSetHidden = asyncHandler(async (req, res) => {
  const { hidden, reason } = req.body;
  if (typeof hidden !== 'boolean') throw new HttpError(400, 'Thiếu trường hidden (true/false)');
  if (hidden && !reason?.trim()) throw new HttpError(400, 'Vui lòng nhập lý do gỡ sản phẩm');
  const product = await Product.findByIdAndUpdate(
    param(req, 'id'),
    { hidden, hiddenReason: hidden ? reason.trim() : '' },
    { returnDocument: 'after' }
  ).populate('shop', 'name status');
  if (!product) throw new HttpError(404, 'Không tìm thấy sản phẩm');
  res.json(product);
});
// Quyen-code: kết thúc
