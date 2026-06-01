const Post = require('../models/Post');
const User = require('../models/User');

exports.createPost = async (req, res) => {
  try {
    const post = await Post.create({ ...req.body, author: req.user.id });
    await post.populate('author', 'name avatar title');
    res.status(201).json({ success: true, data: post });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
};

exports.getFeed = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const user = await User.findById(req.user.id);
    const authorIds = [req.user.id, ...user.connections];

    const posts = await Post.find({ author: { $in: authorIds } })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate('author', 'name avatar title')
      .populate('comments.author', 'name avatar');

    const total = await Post.countDocuments({ author: { $in: authorIds } });
    res.json({ success: true, data: posts, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    const idx = post.likes.indexOf(req.user.id);
    if (idx === -1) post.likes.push(req.user.id);
    else post.likes.splice(idx, 1);
    await post.save();
    res.json({ success: true, likes: post.likes.length });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.addComment = async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $push: { comments: { author: req.user.id, content: req.body.content } } },
      { new: true }
    ).populate('comments.author', 'name avatar');
    res.json({ success: true, data: post.comments });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
};
