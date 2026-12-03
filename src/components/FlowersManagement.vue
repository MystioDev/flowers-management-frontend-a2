<script setup>
import { createFlowers, deleteFlowers, getFlowers } from "../api/flowers";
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

    async createNewFlower() {
      await createFlowers(this.newflowers);
      await this.loadFlowers();
    },

    async deleteNewFlower(id) {
      await deleteFlowers(id);
      await this.loadFlowers();
    },
  },

  mounted() {
    this.loadFlowers();
  },
};
</script>

<template>
  <form @submit.prevent="createNewFlower" class="">
    <label for="name">Name</label>
    <input v-model="newflowers.name" type="name" name="name" />

    <label for="color">Color</label>
    <input v-model="newflowers.color" type="text" name="color" />

    <label for="image">Image</label>
    <input v-model="newflowers.image" type="text" name="image" />

    <label for="isAngiosperm">IsAngiosperm</label>
    <input
      v-model="newflowers.isAngiosperm"
      type="checkbox"
      name="isAngiosperm"
    />

    <button type="submit">Beküldés</button>
  </form>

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
        <button v-on:click="deleteNewFlower(flower.id)">Törlés</button>
      </tr>
    </tbody>
  </table>
</template>
