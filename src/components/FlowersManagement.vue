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
  <div class="border-2 bg-white border-slate-200 flex flex-col rounded-2xl">
    <div class="flex flex-col p-4">
      <h1 class="font-bold text-xl">Új virág hozzáadása</h1>
      <p class="text-sm opacity-75">
        Add meg az új növény adatait a nyilvántartásba vételhez.
      </p>
    </div>
    <div class="p-4 m-4">
      <form @submit.prevent="createNewFlower" class="">
        <div class="flex">
          <div class="flex flex-col p-4">
            <label for="name" class="font-semibold opacity-70">Name:</label>
            <input
              v-model="newflowers.name"
              type="name"
              name="name"
              class="w-70 h-10 p-2"
              placeholder="Rózsa"
            />
          </div>
          <div class="flex flex-col p-4">
            <label for="color" class="font-semibold opacity-70">Color:</label>
            <input
              v-model="newflowers.color"
              type="text"
              name="color"
              class="w-70 h-10 p-2"
              placeholder="Vörös"
            />
          </div>
          <div class="flex flex-col p-4">
            <label for="image" class="font-semibold opacity-70">Image:</label>
            <input
              v-model="newflowers.image"
              type="text"
              name="image"
              class="w-70 h-10 p-2"
              placeholder="https://...."
            />
          </div>
        </div>
        <hr class="opacity-20 p-2">
        <div class="flex justify-between">
          <div>
            <input
              v-model="newflowers.isAngiosperm"
              type="checkbox"
              name="isAngiosperm"
              class="enabled:bg-blue-200 enabled:text-white"
            />
            <label for="isAngiosperm" class="font-semibold pl-2">IsAngiosperm</label>
          </div>
          <button type="submit" class="bg-green-700 text-white rounded-xl py-2 px-8 text-lg font-semibold">+ Beküldés</button>
        </div>
      </form>
    </div>
  </div>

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
