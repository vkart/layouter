<template>
  <div
    class="Placeholder"
    :data-dragover="dragover ? true : null"
    @dragover.prevent
    @dragenter.stop="dragEnter"
    @dragleave.stop="dragLeave"
    @drop.prevent="drop"
  />
</template>

<script>
export default {
  name: 'Placeholder',
  components: {
  },
  props: {
    item: Object
  },
  emits: ['drop'],
  data () {
    return { dragover: false };
  },
  methods: {
    dragEnter () {
      console.log('DRAGENTER');
      this.dragover = true;
    },
    dragLeave () {
      console.log('DRAGLEAVE');
      this.dragover = false;
    },
    drop (e) {
      console.log('PLACEHOLDER > ON DROP', e);
      this.$emit('drop');
    }
  }
};
</script>

<style scoped lang="scss">
.Placeholder {
  min-height: 144px;
  border: 1px #000 solid;

  background:
    linear-gradient(to top left,
       rgba(0,0,0,0) 0%,
       rgba(0,0,0,0) calc(50% - 0.8px),
       rgba(0,0,0,0.25) 50%,
       rgba(0,0,0,0) calc(50% + 0.8px),
       rgba(0,0,0,0) 100%),
    linear-gradient(to top right,
       rgba(0,0,0,0) 0%,
       rgba(0,0,0,0) calc(50% - 0.8px),
       rgba(0,0,0,0.25) 50%,
       rgba(0,0,0,0) calc(50% + 0.8px),
       rgba(0,0,0,0) 100%);

    &[data-dragover] {
      background-color: #FF00FF88;
    }
}
</style>
