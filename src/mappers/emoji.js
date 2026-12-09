// مپرهای ایموجی؛ شکل دیتای API به شکل مورد نیاز UI تبدیل می‌شود

export const mapEmoji = ({ id, character, name, price, rating, mood, stock }) => ({
  id,
  character,
  name,
  price,
  rating,
  mood,
  stock,
});

export const mapComment = ({ id, author, text, createdAt }) => ({
  id,
  author,
  text,
  createdAt,
});

export const mapEmojiDetail = (emoji) => ({
  ...mapEmoji(emoji),
  comments: (emoji.comments ?? []).map(mapComment),
});

export const mapCart = ({ items = [] } = {}) =>
  items.map(({ quantity, emoji }) => ({ quantity, emoji: mapEmoji(emoji) }));

export const mapOrder = (order) => ({ ...order });
