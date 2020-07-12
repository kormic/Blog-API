class Tag {
  constructor(public id: number, public name: string) {
    if (name.length === 0) throw new Error("A tag name should not be empty");
  }
}

export default Tag;
