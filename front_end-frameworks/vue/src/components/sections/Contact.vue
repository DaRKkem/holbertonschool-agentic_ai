<!-- Contact.vue Component -->

<script setup>
import { ref, reactive, computed } from "vue";
import { FolderCode, Users, Sparkles, User, AtSign, Mail } from "lucide-vue-next";
import GradientBackground from "../ui/GradientBackground.vue";
import SectionBadge from "../ui/SectionBadge.vue";
import SectionTitle from "../ui/SectionTitle.vue";
import Button from "../ui/Button.vue";

const DEFAULT_FEEDBACK = "Please fill all required fields.";

const formData = reactive({ name: "", email: "", message: "" });
const isSending = ref(false);
const feedback = ref(DEFAULT_FEEDBACK);

// Validation: recalculated automatically when formData changes
const isNameValid = computed(() => formData.name.trim().length >= 2);
const isEmailValid = computed(() => formData.email.includes("@") && formData.email.includes("."));
const isMessageValid = computed(() => formData.message.trim().length >= 10);
const isFormValid = computed(() => isNameValid.value && isEmailValid.value && isMessageValid.value);

async function handleSubmit() {
  isSending.value = true;
  feedback.value = "Sending...";

  await new Promise((resolve) => setTimeout(resolve, 1500));

  isSending.value = false;
  feedback.value = "Message sent!";
  Object.assign(formData, { name: "", email: "", message: "" });

  setTimeout(() => {
    feedback.value = DEFAULT_FEEDBACK;
  }, 3000);
}
</script>

<template>
  <section
    id="contact-section"
    class="relative py-24 flex flex-col justify-center items-center border-b border-surface overflow-hidden"
  >
    <!-- Gradient Background -->
    <GradientBackground />

    <div class="container-page w-full">
      <!-- Eyebrow -->
      <SectionBadge>Start your AI journey</SectionBadge>

      <!-- Title -->
      <SectionTitle class="text-5xl md:text-7xl">
        Ready to Explore
        <span class="block text-accent-soft">Agentic AI?</span>
      </SectionTitle>

      <!-- Buttons -->
      <div class="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
        <Button href="https://www.holbertonschool.fr/rejoindre-lhippocamp">
          Enroll at Holberton School →
        </Button>
        <Button href="https://www.holbertonschool.fr/admission" variant="ghost">
          Need more information?
        </Button>
      </div>

      <!-- Highlights -->
      <div class="flex flex-wrap justify-center items-center gap-8 text-sm text-text-dim">
        <span class="flex items-center gap-2"><FolderCode class="w-4 h-4 text-accent" /> Project-based learning</span>
        <span class="flex items-center gap-2"><Users class="w-4 h-4 text-accent" />Peer learning environment</span>
        <span class="flex items-center gap-2"><Sparkles class="w-4 h-4 text-accent" />AI-powered workflows</span>
      </div>

      <!-- Form: .prevent replaces e.preventDefault() -->
      <form
        class="w-full max-w-2xl mt-8 p-8 flex flex-col justify-center items-center gap-8 text-start rounded-3xl border border-line bg-bg/80 backdrop-blur shadow-2xl shadow-bg/40"
        @submit.prevent="handleSubmit"
      >
        <!-- F1 -->
        <div class="field">
          <label for="name" class="field-label">
            <User class="w-4 h-4 text-accent" />
            Full name
          </label>

          <input
            id="name"
            v-model="formData.name"
            name="name"
            type="text"
            placeholder="Your full name..."
            autocomplete="off"
            :class="['field-input', isNameValid ? 'focus:border-accent' : 'focus:border-red-500']"
          />
        </div>

        <!-- F2 -->
        <div class="field">
          <label for="email" class="field-label">
            <AtSign class="w-4 h-4 text-accent" />
            Email
          </label>

          <input
            id="email"
            v-model="formData.email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autocomplete="off"
            :class="['field-input', isEmailValid ? 'focus:border-accent' : 'focus:border-red-500']"
          />
        </div>

        <!-- F3 -->
        <div class="field">
          <label for="message" class="field-label">
            <Mail class="w-4 h-4 text-accent" />
            Message
          </label>

          <textarea
            id="message"
            v-model="formData.message"
            name="message"
            placeholder="Tell us about your project or learning goals!"
            autocomplete="off"
            :class="['field-input min-h-32 resize-none', isMessageValid ? 'focus:border-accent' : 'focus:border-red-500']"
          ></textarea>
        </div>

        <!-- Button -->
        <button
          type="submit"
          :disabled="!isFormValid || isSending"
          class="btn-primary shadow-accent/40 w-full disabled:opacity-60 disabled:cursor-not-allowed"
        >
          Send message
        </button>

        <!-- Feedback -->
        <p class="min-h-5 text-sm text-text-dim">{{ feedback }}</p>
      </form>
    </div>
  </section>
</template>
