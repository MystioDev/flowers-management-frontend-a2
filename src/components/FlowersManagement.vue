<script setup>
import { getFlowers } from "../api/flowers";
</script>

<script>
export default {
  data() {
    return {
      flowers: [],
      newflowers: {
        id: -1,
        name: "",
        color: "",
        image: "",
        isAngiosperm: false,
      },
    };
  },

  methods: {
    async loadFlowers() {
      this.flowers = await getFlowers();
    },
  },

  mounted() {
    this.loadFlowers();
  },
};
</script>

<template>
  <table class="">
    <thead class="">
      <tr>
        <th>id</th>
        <th>name</th>
        <th>color</th>
        <th>image</th>
        <th>isAngiosperm</th>
      </tr>
    </thead>
    <tbody class="">
      <tr v-for="flower in flowers">
        <td>{{ flower.id }}</td>
        <td>{{ flower.name }}</td>
        <td>{{ flower.color }}</td>
        <td><img :src="flower.image" :alt="flower.name" /></td>
        <td>{{ flower.isAngiosperm }}</td>
      </tr>
    </tbody>
  </table>
</template>
