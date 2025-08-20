<template>
  <div class="flat-row">
    <div class="flat-row__plan flat-row__plan--xl">
      <img 
        :src="flat.planImage" 
        :alt="`План ${flat.name}`"
        class="flat-row__plan-image"
      />
    </div>

    <div class="flat-row__plan flat-row__plan--mobile">
      <img 
        :src="flat.planImage" 
        :alt="`План ${flat.name}`"
        class="flat-row__plan-image"
      />
    </div>

    <div class="flat-row__name">
      <h3 class="flat-row__title">{{ flat.name }}</h3>
      <p class="flat-row__address">{{ flat.address }}</p>
    </div>

    <div class="flat-row__area">
      <span class="flat-row__label">Площадь</span>
      <div>
        <span class="flat-row__value">{{ flat.area }}</span>
        <span class="flat-row__unit">м²</span>
      </div>
    </div>

    <div class="flat-row__floor">
      <span class="flat-row__label">Этаж</span>
      <div>
        <span class="flat-row__value">{{ flat.floor }}</span>
        <span class="flat-row__unit">из {{ flat.totalFloors }}</span>
      </div>
    </div>

    <div class="flat-row__price">
      <span class="flat-row__label">Цена</span>
      <div>
        <span class="flat-row__value flat-row__price-value">{{ formatPrice(flat.price) }}</span>
        <span class="flat-row__unit">₽</span>
      </div>
    </div>

    <!-- План квартиры для 960-1439px (справа) -->
    <div class="flat-row__plan flat-row__plan--lg">
      <img 
        :src="flat.planImage" 
        :alt="`План ${flat.name}`"
        class="flat-row__plan-image"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Flat } from '~/types/flats';

defineProps<{
  flat: Flat;
}>();

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('ru-RU').format(price);
};
</script>

<style lang="scss" scoped>
.flat-row {
  // Mobile-first: вертикальные карточки
  display: flex;
  flex-direction: column;
  padding: $spacing-md;
  margin-bottom: $spacing-sm;
  border-radius: $border-radius-large;
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  background: $bg-white;
  transition: all 0.2s ease;
  font-family: 'PT Root UI', sans-serif;

  &:hover {
    background: #f8fafc;
    transform: none;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  }

  &:last-child {
    border-bottom: none;
  }

  @include media(desktop) {
    display: grid;
    grid-template-columns: 1fr 100px 100px 140px 80px;
    gap: 20px;
    
    @include media(desktop-xl) {
      grid-template-columns: 80px 1fr 100px 100px 140px;
    }
    padding: 20px;
    margin-bottom: 0;
    border-radius: 0;
    border: none;
    border-bottom: 1px solid #e2e8f0;
    box-shadow: none;

    &:hover {
      background: #f8fafc;
      transform: translateY(-1px);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    }

    &:last-child {
      border-radius: 0 0 $border-radius $border-radius;
    }
  }

  &__plan {
    align-self: center;
    margin-bottom: $spacing-sm;
    display: flex;
    align-items: center;
    justify-content: center;

    &-image {
      width: 80px;
      height: 80px;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      background: #f8fafc;
      object-fit: cover;
    }

    &--xl, &--lg {
      display: none;
    }
    
    &--mobile {
      display: flex;
    }

    @include media(desktop) {
      align-self: auto;
      margin-bottom: 0;

      &-image {
        width: 60px;
        height: 60px;
      }
      
      &--mobile {
        display: none;
      }
      
      &--lg {
        display: flex;
      }
    }
    @include media(desktop-xl) {
      &--xl {
        display: flex;
      }
      &--lg {
        display: none;
      }
    }
  }

  &__name {
    text-align: center;
    margin-bottom: 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 4px;

    @include media(desktop) {
      text-align: left;
      margin-bottom: 0;
    }
  }

  &__title {
    font-size: 18px;
    font-weight: 600;
    color: $text-dark;
    margin: 0 0 8px 0;
    line-height: 1.3;

    @include media(desktop) {
      font-size: 16px;
      margin: 0;
    }
  }

  &__address {
    font-size: 15px;
    color: $text-secondary;
    margin: 0;
    line-height: 1.3;

    @include media(desktop) {
      font-size: 14px;
    }
  }

  &__area,
  &__floor,
  &__price {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 0;
    border-top: 1px solid #f1f5f9;

    @include media(desktop) {
      flex-direction: column;
      justify-content: center;
      gap: 2px;
      padding: 0;
      border-top: none;
    }
  }

  &__area:first-of-type {
    border-top: 1px solid #e2e8f0;
    margin-top: $spacing-sm;

    @include media(desktop) {
      border-top: none;
      margin-top: 0;
    }
  }

  &__label {
    font-size: 14px;
    font-weight: 500;
    color: $text-secondary;

    @include media(desktop) {
      display: none;
    }
  }

  &__value {
    font-size: 16px;
    font-weight: 600;
    color: $text-dark;
    line-height: 1.2;
  }

  &__unit {
    font-size: 14px;
    font-weight: 400;
    color: $text-secondary;
    margin-left: 4px;
    line-height: 1.2;
  }

  &__price-value {
    font-size: 18px;
    font-weight: 700;
    color: $color-success;
  }

  &__price &__unit {
    color: $color-success;
    font-weight: 500;
  }
}
</style>