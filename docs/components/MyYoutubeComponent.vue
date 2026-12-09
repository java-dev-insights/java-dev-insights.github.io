<template>
    <div class="card">
        <YouTubeEmbed :video-id="props.videoId" />
        <p class="title" v-if="title">{{ title }}</p>
    </div>    
</template>

<script setup>
import { ref, computed, defineProps } from 'vue';

const props = defineProps({
  videoId: { type: String, required: true },
  title: { type: String }
})
</script>

<style scoped>
.card {
  /* border: 5px solid black; */
  /* border-radius: 20px; */
  /* padding: 10px; */  
  text-align: center;
  background-color: black;
  padding: none;
  margin: none;
}
.title {
  color: white;
  padding-bottom: 10px;
}
</style>