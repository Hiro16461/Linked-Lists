import  LinkedList  from "./linkedList.js";

const list = new LinkedList();

list.append('dog');
list.append('cat');
list.append('parrot');
list.append('hamster');
list.append('snake');
list.append('turtle');
console.log(list.getSize());
console.log(list.getHead());
console.log(list.getTail());
console.log(list.pop());

console.log(list.at(5));


console.log(list.toString());
