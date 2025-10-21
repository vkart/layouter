<template>
  <div
    class="Item"
    :data-hover="isHovered ? isHovered : null"
    :data-selected="isSelected ? isSelected : null"
    :data-type="item.type"
    @click.stop="click"
    @mouseover.stop="mouseOver"
    @mouseleave.stop="mouseLeave"
    @dragstart.stop="dragStart"
    @dragend.stop="dragEnd"
    draggable="true"
  >
    <div class="Item-Handle _Top" @click.stop="addItem('top')" />
    <div class="Item-Handle _Bottom" @click.stop="addItem('bottom')" />
    <div class="Item-Handle _Left" @click.stop="addItem('left')" />
    <div class="Item-Handle _Right" @click.stop="addItem('right')" />
    <div class="Item-Label" v-text="label" />

    <template v-if="item.type === 'Col'">
      <div class="Col" :data-empty="item.content.length ? null : true">
        <Item v-for="item in item.content" :item="item" @add-item="handleAddItem" />
        <div class="Button _floating"
          @click.stop="insertPlaceholder(item)"
          v-if="!item.content.length">􀅼</div>
      </div>
    </template>
    <template v-if="item.type === 'Row'">
      <div class="Row" :data-empty="item.content.length ? null : true">
        <Item v-for="item in item.content" :item="item" @add-item="handleAddItem" />
        <div class="Button _floating"
          @click.stop="insertPlaceholder(item)"
          v-if="!item.content.length">􀅼</div>
      </div>
    </template>
    <template v-if="item.type === 'Slide'">
      <div class="Slide">
        <div class="Slide-Title" v-if="item.title">
          <div class="Slide-TitleText" v-text="item.title" />
        </div>
        <div class="Slide-Items Col" :data-empty="item.content.length ? null : true">
          <Item v-for="item in item.content" :item="item" @add-item="handleAddItem" />
          <div class="Button _floating"
            @click.stop="insertPlaceholder(item)"
            v-if="!item.content.length">􀅼</div>
        </div>
      </div>
    </template>

    <template v-if="item.type === 'Card'">
      <Card content="item.content" :item="item" @add-item="handleAddItem" />
    </template>
    <template  v-if="item.type === 'Placeholder'">
      <Placeholder
        content="item.content"
        :item="item"
        @add-item="handleAddItem"
        @drop="drop(item)"
      />
    </template>
  </div>
</template>

<script>
import Card from '@/components/Card.vue';
import Placeholder from '@/components/Placeholder.vue';
import { store } from '@/store/store.js';

export default {
  name: 'Item',
  components: {
    Card,
    Placeholder
  },
  props: {
    item: Object
  },
  emits: ['addItem'],
  computed: {
    label () {
      const { type } = this.item;
      const icon = this.icon(type);

      return icon ? icon + ' ' + type : type;
    },
    isHovered () {
      return store.hoveredItem === this.item;
    },
    isSelected () {
      return store.selectedItem === this.item;
    }
  },
  methods: {
    click () {
      store.selectItem(this.item);
    },
    addItem (dir) {
      if (store.selectedItem) return;
      this.$emit('addItem', this.item, dir);
    },
    handleAddItem (item, dir) {
      this.$emit('addItem', item, dir);
    },
    insertPlaceholder (parent) {
      store.insertPlaceholder(parent);
    },
    mouseOver () {
      store.hoverItem(this.item);
    },
    mouseLeave () {
      store.hoverItem(null);
    },
    dragStart () {
      store.dragItem(this.item);
    },
    dragEnd () {
      console.log('DRAG END');
      store.dragItem(null);
    },
    drop (target) {
      console.log('DROP');
      const item = store.draggedItem;

      store.dragItem(null);

      if (item.permanent) {
        store.replaceItem(item, target);
      } else {
        store.swapItems(item, target);
      }
    },
    icon (type) {
      switch (type) {
        case 'Row': return '􀧈';
        case 'Col': return '􀧊';
        case 'Slide': return '􀏜';
        case 'Card': return '􀤳';
        case 'Placeholder': return '􀥁';
      }
    }
  }
};
</script>

<style scoped lang="scss">
.Item {
  flex: 0 0  content;
  display: flex;
  position: relative;

  > div {
    flex: 1 1 content;
  }

  &:before {
    content: '';
    position: absolute;
    z-index: 150;
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
    display: none;
  }

  &[data-selected] {
    > .Item-Label {
      display: flex;
      background-color: #0F62FE;
    }

    &:before {
      display: block;
      background-color: #0F62FE22 !important;
      outline: 2px solid #0F62FE;
    }

    > .Item-Handle:before {
      background-color: #0F62FE;
    }
  }

  &[data-hover] {
    > .Item-Handle {
      opacity: 0.75;

      &:hover {
        opacity: 1;
      }
    }

    > .Item-Label {
      display: flex;
    }

    &:before {
      display: block;
      background-color: #FF00FF22;
    }
  }
}

.Item-Label {
  position: absolute;
  z-index: 200;
  left: calc(50% - 48px);
  top: calc(50% - 12px);
  width: 120px;
  height: 24px;
  border-radius: 4px;
  background-color: #FF00FF;
  color: #FFF;
  display: none;
  justify-content: center;
  align-items: center;
}

.Item-Handle {
  position: absolute;
  z-index: 250;
  opacity: 0;

  &:before {
    content: '';
    display: block;
    position: absolute;
    left: 9px;
    right: 9px;
    top: 9px;
    bottom: 9px;
    border-radius: 9px;
    background-color: #FF00FF;
  }

  &:hover:before {
    left: 7px;
    right: 7px;
    top: 7px;
    bottom: 7px;
  }

  &._Top {
    left: 24px;
    right: 24px;
    height: 24px;
    top: -12px;
  }

  &._Bottom {
    left: 24px;
    right: 24px;
    height: 24px;
    bottom: -12px;
  }

  &._Left {
    top: 24px;
    bottom: 24px;
    width: 24px;
    left: -12px;
  }

  &._Right {
    top: 24px;
    bottom: 24px;
    width: 24px;
    right: -12px;
  }
}

.Col {
  display: flex;
  flex-direction: column;
  min-height: 144px;
  gap: 8px;

  &[data-empty] {
    background-color: #FF0;
  }

  > div {
    flex: 0 0 content;
  }

  > div:last-child {
    flex: 1 0 content;
  }
}
.Row {
  display: flex;
  flex-direction: row;
  min-height: 144px;
  gap: 8px;

  &[data-empty] {
    background-color: #FF0;
  }

  > div {
    flex: 1;
  }
}
.Slide {
  min-height: 96px;
  background-color: #0000FF11;
  display: flex;
  flex-direction: column;
  justify-content: stretch;
}

.Slide-Title {
  padding-top: 8px;
  flex: 0 0 auto;
}

.Slide-TitleText {
  font-size: 20px;
  line-height: 24px;
  padding-top: 9px;
  padding-block: 7px;
}

.Slide-Items {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 144px;
  gap: 8px;

  &[data-empty] {
    background-color: #FF0;
  }
}

.Button {
  &._floating {
    position: absolute;
    z-index: 300;
    width: 48px;
    height: 48px;
    box-sizing: border-box;
    border-radius: 24px;
    border: 2px solid #FF00FF;
    color: #FF00FF;
    right: 8px;
    bottom: 8px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    line-height: 48px;

    &:hover {
      background-color: #FF00FF;
      color: #FFF;
    }
  }
}
</style>
