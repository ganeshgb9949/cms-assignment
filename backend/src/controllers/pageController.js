let pages = [];

export const getPages = (req, res) => {
  res.json(pages);
};

export const createPage = (req, res) => {
  const page = {
    id: Date.now(),
    ...req.body,
  };

  pages.push(page);

  res.status(201).json(page);
};

export const updatePage = (req, res) => {
  const id = Number(req.params.id);

  pages = pages.map((page) =>
    page.id === id ? { ...page, ...req.body } : page
  );

  res.json({ message: "Page updated" });
};

export const deletePage = (req, res) => {
  const id = Number(req.params.id);

  pages = pages.filter((page) => page.id !== id);

  res.json({ message: "Page deleted" });
};