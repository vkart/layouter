import { reactive } from 'vue';
import report from '@/data/report.js';

const MAX_HISTORY = 10;
const DEFAULT_ITEMS = [{
  type: 'Card',
  name: 'Card #',
  permanent: true
}, {
  type: 'Slide',
  title: 'Slide #',
  permanent: true,
  content: [{
    type: 'Placeholder'
  }]
}];

export const store = reactive({
  hoveredItem: null,
  selectedItem: null,
  draggedItem: null,
  items: [...DEFAULT_ITEMS, ...report],
  history: [],

  hoverItem (item) {
    if (this.selectedItem) return;

    this.hoveredItem = item;
  },

  selectItem (item) {
    this.hoverItem(null);
    this.selectedItem = this.selectedItem === item ? null : item;
  },

  dragItem (item) {
    this.draggedItem = item;
  },

  addItem (item, dir) {
    const parent = this.findParentItem(item);

    if (!parent) return;

    this.pushHistory();
    this.insertItem(parent, item, dir);
  },

  deleteItem (item) {
    if (!item) return;

    const parent = this.findParentItem(item);

    if (!parent) return;

    this.pushHistory();
    this.remove(parent.content, item);
    this.selectItem(null);

    // TODO:
    // this.shakeTree(parent);
  },

  replaceItem (item, target) {
    const parent = this.findParentItem(target);
    const newItem = item.permanent ? deepCopy(item) : item;

    this.pushHistory();
    this.replace(parent.content, target, newItem);
  },

  swapItems (item, target) {
    const targetParent = this.findParentItem(target);
    const itemParent = this.findParentItem(item);

    this.pushHistory();

    if (targetParent === itemParent) {
      const { content } = targetParent;
      const targetIndex = content.findIndex(el => el === target);
      const itemIndex = content.findIndex(el => el === item);

      content.splice(targetIndex, 1, item);
      content.splice(itemIndex, 1, target);
    } else {
      this.replace(targetParent.content, target, item);
      this.replace(itemParent.content, item, target);
    }
  },

  findParentItem (item, parent = { type: 'Col', content: this.items }) {
    if (!parent.content) return null;

    const { content } = parent;

    for (let i = 0; i < content.length; i++) {
      const el = content[i];

      if (el === item) return parent;

      const _parent = this.findParentItem(item, content[i]);

      if (_parent) return _parent;
    }

    return null;
  },

  insertPlaceholder (parent) {
    this.pushHistory();
    this.insert(parent, this.placeholder());
  },

  insertItem (parent, item, dir) {
    if (!parent) return;

    const { type } = parent;

    this.pushHistory();

    switch (type) {
      case 'Row':
        if (dir === 'left') {
          this.insertBefore(parent.content, item, this.placeholder());
        }
        if (dir === 'right') {
          this.insertAfter(parent.content, item, this.placeholder());
        }
        if (dir === 'top') {
          this.replace(
            parent.content,
            item,
            this.col(this.placeholder(), item)
          );
        }
        if (dir === 'bottom') {
          this.replace(
            parent.content,
            item,
            this.col(item, this.placeholder())
          );
        }
        break;
      case 'Col':
      case 'Slide':
        if (dir === 'top') {
          this.insertBefore(parent.content, item, this.placeholder());
        }
        if (dir === 'bottom') {
          this.insertAfter(parent.content, item, this.placeholder());
        }
        if (dir === 'left') {
          this.replace(
            parent.content,
            item,
            this.row(this.placeholder(), item)
          );
        }
        if (dir === 'right') {
          this.replace(
            parent.content,
            item,
            this.row(item, this.placeholder())
          );
        }
        break;
    }
  },

  remove (arr, target) {
    const index = arr.findIndex(el => el === target);

    if (index < 0) return;

    arr.splice(index, 1);
  },

  replace (arr, target, newElement) {
    const index = arr.findIndex(el => el === target);

    if (index < 0) return;

    arr.splice(index, 1, newElement);
  },

  insert (parent, newElement) {
    if (!parent.content) return;

    parent.content.push(newElement);
  },

  insertBefore (arr, target, newElement) {
    const index = arr.findIndex(el => el === target);

    if (index < 0) return;

    arr.splice(index, 0, newElement);
  },

  insertAfter (arr, target, newElement) {
    const index = arr.findIndex(el => el === target);

    if (index < 0) return;

    arr.splice(index + 1, 0, newElement);
  },

  placeholder () {
    return {
      type: 'Placeholder'
    };
  },

  col (...content) {
    return {
      type: 'Col',
      content
    };
  },

  row (...content) {
    return {
      type: 'Row',
      content
    };
  },

  pushHistory () {
    if (this.history.length > MAX_HISTORY) this.history.shift();

    console.log('STORE > PUSH HISTORY');

    this.history.push(deepCopy(this.items));
  },

  popHistory () {
    console.log('STORE > POP HISTORY', this.history.length);

    if (!this.history.length) return;

    const items = this.history.pop();

    this.items.splice(0, this.items.length, ...items);
  }
});

function deepCopy (obj) {
  return JSON.parse(JSON.stringify(obj));
}
