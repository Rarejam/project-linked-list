//create a node class/constructor
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

// create a linked List class
class LinkedList {
  constructor() {
    this.head = null;
    this.length = 0;
  }

  //gets size of linked list
  size = function () {
    return this.length;
  };

  //gets head of linked list
  headLink = function () {
    return this.head;
  };

  //adds a node to the end of the list
  append(value) {
    const node = new Node(value);

    if (this.head == null) {
      this.head = node;
    } else {
      let currentNode = this.head;

      while (currentNode.next != null) {
        currentNode = currentNode.next;
      }
      currentNode.next = node;
      this.length++;
    }
  }

  //adds a node to the beginning of the linked list
  prepend(value) {
    const node = new Node(value); //creates a new node

    node.next = this.head; //set the new node(new head).next to be the old head
    //making the new node be the new head and the old head being the new nex of the new node

    this.head = node; // then: move head to the new node
    this.length++;
  }

  //   gets last node in the linked List
  tail = function () {
    let currentNode = this.head;
    while (currentNode.next != null) {
      currentNode = currentNode.next;
    }
    return currentNode;
  };

  //gets element at the index given
  at = function (index) {
    let currentNode = this.head;

    //to keep track of the index
    //because were counting towards an ndex not the whole list(loop)
    let count = 0;
    if (index > this.length) {
      return null;
    }
    while (count < index) {
      //iterate through the count
      count++;
      currentNode = currentNode.next;
    }

    return currentNode;
  };

  //removes last element from the linked list
  pop = function () {
    let currentNode = this.head;
    let previousNode = null;
    while (currentNode.next != null) {
      previousNode = currentNode;
      currentNode = currentNode.next;
    }
    previousNode.next = null;

    this.length--;
  };

  // returns true if the passed in value is in the list and otherwise returns false.
  contains = function (value) {
    let currentNode = this.head;

    while (currentNode.next != null) {
      //i the data of each node in the list isnt equal to the value passed in as a parameter
      // then return false else retuen true
      if (currentNode.data === value) {
        return true;
      }
      currentNode = currentNode.next;
    }
    return false;
  };

  //    returns the index of the node containing value, or null if not found.
  find = function (value) {
    //always start from the head of the linked list
    let currentNode = this.head;
    // since it starts from 0th index start from -1 to get the real index of the value in the list
    let count = -1;
    while (currentNode.next != null) {
      //iterate through the list
      count++;
      //if the currentNode data is equal the value provided
      if (currentNode.data == value) {
        // return currentNode;
        //return the count iteration value
        return count;
      } else currentNode = currentNode.next; // else just move on to the next node
    }
    //return null if the value isnt in the list
    return null;
  };

  //represents your LinkedList objects as strings
  toString = function () {
    let currentNode = this.head;
    let result = "";

    while (currentNode.next != null) {
      //   currentNode.data to access the value of the current node
      result += `(${currentNode.data}) --> `;
      currentNode = currentNode.next;
    }
    result += "null"; // end of the list
    return result;
  };

  //hat inserts a new node with the provided value at the given index.
  insertAt = function (index, value) {
    const node = new Node(value);

    let currentNode = this.head;
    let count = 0;
    let previousNode = null;

    if (index > this.length) {
      return null;
    } else if (index === 0) {
      // this will set the next(pointer) of the new head to the old head
      // which is initially the current node
      node.next = currentNode;
      //this then sets the new head to be the new node
      this.head = node;
    } else {
      while (count < index) {
        count++;
        previousNode = currentNode;
        currentNode = currentNode.next;
      }
      previousNode.next = node;
      node.next = currentNode;
    }
    this.length++;
  };

  removeAt = function (index) {
    let currentNode = this.head;
    let previousNode = null;
    let count = 0;

    if (index === 0) {
      //set the new head to be the prev head's next node
      this.head = currentNode.next;

      //   currentNode = null; no need to set the prev to be null it will crash cuz the prev is now the new

      //reduce the length
      this.length--;
    } else {
      while (count < index) {
        //increment count
        count++;
        previousNode = currentNode;
        currentNode = currentNode.next;
      }
      //here currentNode.next isnt null yet
      previousNode.next = currentNode.next;
      //to avoid previousNode.next being null lets put the currentNode.next as the second step
      currentNode.next = null;
      //decrement length after removal
      this.length--;
    }
  };
}

const list = new LinkedList();

list.append("Orange");
list.append("Apple");
list.append("Pear");
list.append("Rasberry");
list.append("Cramberry");
list.append("Strawberry");

list.prepend("cat");
// list.prepend("wolve");

console.log("list", list); //gets the LinkedList
// console.log(list.length);
// console.log("head", list.headLink()); //add a node to the beginning of the list
// console.log("tail", list.tail()); //adds a node to the end of the list
// console.log("pop", list.pop()); //removes last node from list
// console.log("index", list.at(5)); //returns value at index
console.log("list size", list.size()); //returns length
// console.log("find", list.find("Pear")); //finds the index of the given value in the Linkedlist
// console.log("insertAt", list.insertAt(0, "rose")); //inserts a node with a part value and index
// console.log("contains", list.contains("rose")); //returns true
// console.log("removeAt", list.removeAt(0)); //removes a node at the index provided
console.log("stringed-list", list.toString()); //converts the list to a visual string
// console.log("list", list);
