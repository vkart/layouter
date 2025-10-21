<template>
  <div class="Slide">
    <div class="Slide-Title" v-if="item.title">
      <div class="Slide-TitleText" v-text="item.title" />
    </div>
    <div class="Slide-Items">
    </div>
  </div>
</template>

<script>
export default {
  name: 'Slide',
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
.Slide {
  min-height: 96px;
  background-color: #FF00FF22;
}

.Slide-Title {
  padding-top: 8px;
}

.Slide-TitleText {
  font-size: 20px;
  line-height: 24px;
  padding-top: 9px;
  padding-block: 7px;
}

.Slide-Items {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
</style>
