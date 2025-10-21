<template>
  <main @click="click" @keydown="keyDown">
    <div class="Left">
      <div class="Layout">
        <Item
          v-for="item in content"
          :item="item"
          @add-item="handleAddItem"
        />
      </div>
    </div>
    <div class="Right">
      <div class="Blocks">
        <Item
          v-for="item in blocks"
          :item="item"
          @add-item="handleAddItem"
        />
      </div>
    </div>
  </main>
</template>

<script>
import Item from '@/components/Item.vue';
import { store } from '@/store/store.js';

export default {
  name: 'LayoutView',
  components: {
    Item
  },
  computed: {
    content: () => store.items.filter(el => !el.permanent),
    blocks: () => store.items.filter(el => el.permanent)
  },
  methods: {
    click () {
      store.selectItem(null);
    },
    handleAddItem (item, dir) {
      console.log('HANDLE ADD ITEM', item, dir);
      store.addItem(item, dir);
    },
    keyDown (e) {
      console.log('KEY DOWN', e.key);
    }
  }
};
</script>

<style scoped lang="scss">
main {
  display: flex;
  flex-direction: row;
}

.Left {
  flex: 1 1 auto;
}

.Right {
  flex: 0 0 288px;
  background-color: #F3F4F4;
}

.Layout {
  box-sizing: border-box;
  width: 1368px;
  margin: 0 auto;
  padding: 48px 16px;
  background-color: #F3F4F4;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.Blocks {
  box-sizing: border-box;
  padding: 48px 16px;
  display: flex;
  flex-direction: column;
  align-content: flex-start;
  justify-content: flex-start;
  gap: 24px;
}
</style>
