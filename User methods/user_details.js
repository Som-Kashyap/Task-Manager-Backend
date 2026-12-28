export async function getUser(req, res) {
  return res.status(200).json({ user: req.user });
}
