<template>
  <div class="Card" :style="style" v-text="item.name" />
</template>

<script>
export default {
  name: 'Card',
  components: {
  },
  props: {
    item: Object
  },
  computed: {
    style () {
      const height = this.item.height;

      return height ? { minHeight: `${height}px` } : null;
    }
  },
  methods: {
  }
};
</script>

<style scoped lang="scss">
.Card {
  display: flex;
  min-height: 144px;
  background-color: #A2A9B0;
  border-radius: 16px;
  align-items: center;
  justify-content: center;
}
</style>
