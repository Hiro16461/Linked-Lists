export default class LinkedList {
	constructor() {
		this.head = null;
	}

	append(value) {
		const newNode = new Node(value);
		if (!this.head) {
			this.head = newNode;
			return;
		}
		let current = this.head;
		while (current.next) {
			current = current.next;
		}
		current.next = newNode;
	}

	prepend(value) {
		const newNode = new Node(value);
		if (!this.head) {
			this.head = newNode;
			return;
		}

		const oldHead = this.head;
		this.head = new Node(value, oldHead);
	}

	getSize() {
		let sizeCounter = 0;
		let currentNode = this.getHead();
		while (currentNode !== null) {
			currentNode = currentNode.next;
			sizeCounter++;
		}
		return sizeCounter;
	}

	getHead() {
		return this.head;
	}

	getTail() {
		let tail = this.getHead();
		while (tail.next !== null) {
			tail = tail.next;
		}
		return tail;
	}

	at(index) {
		let currentNode = this.getHead();
		for (let i = 0; i < index; i++) {
			currentNode = currentNode.next;
		}
		return currentNode ? currentNode : null;
	}

	pop() {
		const secondToLastNode = this.at(this.getSize() - 2);
		if (!secondToLastNode) {
			return null;
		}

		secondToLastNode.next = null;
	}

	contains(value) {
		let currentNode = this.getHead();

		while (currentNode !== null) {
			if (currentNode.value === value) {
				return true;
			}
			currentNode = currentNode.next;
		}
		return false;
	}

	find(value) {
		let currentNode = this.getHead();
		let index = 0;
		while (currentNode !== null) {
			if (currentNode.value === value) {
				return index;
			}

			index++;
			currentNode = currentNode.next;
		}
		return null;
	}

	insertAt(value, index) {
		const lastIndex = this.getSize() - 1;
		if (index <= 0 || index > lastIndex) {
			return null;
		}

		const nodeBefore = this.at(index - 1);
		const nodeAfter = this.at(index);

		const newNode = new Node(value);
		nodeBefore.next = newNode;
		newNode.next = nodeAfter;
		return;
	}

	removeAt(index) {
		const lastIndex = this.getSize() - 1;
		if (index < 0 || index > lastIndex) {
			return;
		}

		const nodeAfter = this.at(index + 1);
		if (index === 0) {
			this.head = nodeAfter;
			return;
		}

		const nodeBefore = this.at(index - 1);
		nodeBefore.newNode = nodeAfter;
		return;
	}

	toString() {
		let current = this.head;
		let result = '';
		while (current) {
			result += current.value + ' -> ';
			current = current.next;
		}
		console.log(result + 'null');
	}
}

class Node {
	constructor(value) {
		this.value = value;
		this.next = null;
	}
}
