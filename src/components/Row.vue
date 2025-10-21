<template>
  <div class="Row">ROW</div>
</template>

<script>
export default {
  name: 'Row',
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
.Row {
  display: flex;
  flex-direction: row;
  gap: 8px;
}
</style>
