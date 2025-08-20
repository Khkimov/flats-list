<template>
  <Transition name="scroll-button">
    <button
      v-if="isVisible"
      @click="scrollToTop"
      class="scroll-to-top"
      aria-label="Прокрутить наверх"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M7 14L12 9L17 14"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
  </Transition>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const isVisible = ref(false);

const checkScrollPosition = () => {
  isVisible.value = window.scrollY > 300;
};

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
};

onMounted(() => {
  window.addEventListener('scroll', checkScrollPosition);
  checkScrollPosition();
});

onUnmounted(() => {
  window.removeEventListener('scroll', checkScrollPosition);
});
</script>

<style lang="scss" scoped>
@use 'sass:color';

.scroll-to-top {
  position: fixed;
  bottom: $spacing-sm;
  right: $spacing-sm;
  width: 44px;
  height: 44px;
  background: #95D0A1;
  border: none;
  border-radius: 50%;
  color: $bg-white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 20px rgba($primary-green, 0.4);
  transition: all 0.3s ease;
  z-index: 1000;
  font-family: 'PT Root UI', sans-serif;

  &:hover {
    transform: translateY(-3px) scale(1.05);
    box-shadow: 0 6px 25px rgba($primary-green, 0.6);
    background: linear-gradient(135deg, color.adjust($primary-green, $lightness: -15%) 0%, color.adjust($primary-green, $lightness: -25%) 100%);
  }

  &:active {
    transform: translateY(-1px) scale(1.02);
  }

  svg {
    width: 18px;
    height: 18px;
    transition: transform 0.2s ease;
  }

  &:hover svg {
    transform: translateY(-1px);
  }
}

.scroll-button-enter-active,
.scroll-button-leave-active {
  transition: all 0.3s ease;
}

.scroll-button-enter-from {
  opacity: 0;
  transform: translateY(20px) scale(0.8);
}

.scroll-button-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.8);
}

@include media(mobile) {
  .scroll-to-top {
    bottom: 20px;
    right: 20px;
    width: 48px;
    height: 48px;

    svg {
      width: 20px;
      height: 20px;
    }
  }
}

@include media(desktop) {
  .scroll-to-top {
    bottom: 30px;
    right: 30px;
    width: 56px;
    height: 56px;

    svg {
      width: 24px;
      height: 24px;
    }
  }
}
</style>
