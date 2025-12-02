const catalog = [
  {
    _id: "1",
    title: "Orange",
    category: "Fruit",
    price: 5,
    image: "orangeimg.jpg",
  },
  {
    _id: "2",
    title: "Chocolate",
    category: "Grocery",
    price: 5,
    image: "chocolate.png",
  },
  {
    _id: "3",
    title: "Strawberry",
    category: "Fruit",
    price: 5,
    image: "strawberry.jpg",
  },
  {
    _id: "4",
    title: "Milk",
    category: "Grocery",
    price: 5,
    image: "milk.jpg",
  },
];

class DataService {
  getProducts() {
    return catalog;
  }
}

export default DataService;
