<template>
  <metainfo />
  <RouterView />
</template>

<script>
import { RouterView } from 'vue-router';
import { store } from '@/store/store.js';

export default {
  name: 'App',
  components: {
    RouterView
  },
  setup () {
  },
  created () {
    document.onkeydown = this.onKeyDown;
  },
  methods: {
    onKeyDown (e) {
      console.log('APP > ON KEY DOWN', e, e.key);

      switch (true) {
        case e.key === 'z' && e.metaKey:
          console.log('APP > POP HISTORY');
          store.popHistory();
          break;
        case e.key === 'Backspace':
          store.deleteItem(store.selectedItem);
          break;
      }
    }
  }
};
</script>

<style lang="scss">
body {
  margin: 0;
  padding: 0;
  font-family: SF Pro Display;
  font-size: 16px;
  line-height: 20px;
}
</style>
