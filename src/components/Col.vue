<template>
  <div class="Col">COL</div>
</template>

<script>
export default {
  name: 'Col',
  components: {
  },
  props: {
    item: Object
  },
  methods: {
  }
};
</script>

<style scoped lang="scss">
.Col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
</style>
