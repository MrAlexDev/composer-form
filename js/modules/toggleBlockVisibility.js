const toggleBlockVisibility = (element, action) => {
  element.classList[action]("hidden");
};

export { toggleBlockVisibility };
