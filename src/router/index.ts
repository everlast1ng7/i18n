import { createRouter, createWebHistory } from 'vue-router';
import { Paths } from './routes';
import type { Component } from 'vue';

interface IRoute {
    path: string;
    name: string;
    component: Component;
}

const routes: IRoute[] = [
    {
        path: Paths.root,
        name: 'MainPage',
        component: () => import('../views/MainPage.vue')
    },
    {
        path: Paths.termsAndConditionsPage,
        name: 'TermsAndConditionsPage',
        component: () => import('../views/TermsAndConditionsPage.vue')
    },
    {
        path: Paths.privacyPolicyPage,
        name: 'PrivacyPolicyPage',
        component: () => import('../views/PrivacyPolicyPage.vue')
    },
    {
        path: Paths.responsibleGamingPage,
        name: 'ResponsibleGamingPage',
        component: () => import('../views/ResponsibleGamingPage.vue')
    },
    {
        path: Paths.disclaimerPage,
        name: 'DisclaimerPage',
        component: () => import('../views/DisclaimerPage.vue')
    },
    {
        path: Paths.contactsPage,
        name: 'ContactsPage',
        component: () => import('../views/ContactsPage.vue')
    },
    {
        path: Paths.aboutPage,
        name: 'AboutPage',
        component: () => import('../views/AboutPage.vue')
    }
];

const router = createRouter({
    routes,
    history: createWebHistory(import.meta.env.VITE_BASE_URL),
    scrollBehavior() {
        return { top: 0 };
    }
});

export default router;
