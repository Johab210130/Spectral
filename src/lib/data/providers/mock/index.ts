import bcrypt from "bcryptjs";
import { env } from "@/lib/config/env";
import type {
  AboutContent,
  AdminUser,
  ContactSubmission,
  NewsItem,
  Opportunity,
  OpportunityApplication,
  Person,
  Project,
  Publication,
  ResearchArea,
  Resource,
  SiteSettings,
} from "@/types";
import type {
  CrudRepository,
  DataProvider,
  SlugCrudRepository,
} from "@/lib/data/repositories/interfaces";
import {
  initialAboutContent,
  initialNews,
  initialOpportunities,
  initialPeople,
  initialProjects,
  initialPublications,
  initialResearchAreas,
  initialResources,
  initialSiteSettings,
} from "./seed";

interface MockStore {
  people: Person[];
  publications: Publication[];
  research: ResearchArea[];
  projects: Project[];
  resources: Resource[];
  news: NewsItem[];
  opportunities: Opportunity[];
  siteSettings: SiteSettings;
  aboutContent: AboutContent;
  contactSubmissions: ContactSubmission[];
  applications: OpportunityApplication[];
  users: AdminUser[];
}

const globalForMock = globalThis as unknown as { __spectraMockStore?: MockStore };

function getStore(): MockStore {
  if (!globalForMock.__spectraMockStore) {
    const now = new Date().toISOString();
    const initialAdmin: AdminUser = {
      id: "admin-1",
      name: env.ADMIN_INITIAL_NAME,
      email: env.ADMIN_INITIAL_EMAIL.toLowerCase(),
      passwordHash: bcrypt.hashSync(env.ADMIN_INITIAL_PASSWORD, 10),
      role: "super_admin",
      active: true,
      createdAt: now,
      updatedAt: now,
    };

    globalForMock.__spectraMockStore = {
      people: [...initialPeople],
      publications: [...initialPublications],
      research: [...initialResearchAreas],
      projects: [...initialProjects],
      resources: [...initialResources],
      news: [...initialNews],
      opportunities: [...initialOpportunities],
      siteSettings: { ...initialSiteSettings },
      aboutContent: { ...initialAboutContent },
      contactSubmissions: [],
      applications: [],
      users: [initialAdmin],
    };
  }
  return globalForMock.__spectraMockStore;
}

function createCrudRepo<T extends { id: string; createdAt: string; updatedAt: string }>(
  getList: () => T[],
  setList: (items: T[]) => void,
  prefix: string
): CrudRepository<T> {
  return {
    async getAll() {
      return [...getList()];
    },
    async getById(id: string) {
      return getList().find((item) => item.id === id) ?? null;
    },
    async create(item) {
      const now = new Date().toISOString();
      const created = {
        ...item,
        id: `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        createdAt: now,
        updatedAt: now,
      } as T;
      setList([created, ...getList()]);
      return created;
    },
    async update(id: string, patch: Partial<T>) {
      const list = getList();
      const idx = list.findIndex((item) => item.id === id);
      if (idx === -1) return null;
      const updated = {
        ...list[idx],
        ...patch,
        id,
        updatedAt: new Date().toISOString(),
      };
      const next = [...list];
      next[idx] = updated;
      setList(next);
      return updated;
    },
    async delete(id: string) {
      const list = getList();
      const next = list.filter((item) => item.id !== id);
      if (next.length === list.length) return false;
      setList(next);
      return true;
    },
  };
}

function createSlugCrudRepo<
  T extends { id: string; slug: string; createdAt: string; updatedAt: string },
>(
  getList: () => T[],
  setList: (items: T[]) => void,
  prefix: string
): SlugCrudRepository<T> {
  const base = createCrudRepo(getList, setList, prefix);
  return {
    ...base,
    async getBySlug(slug: string) {
      return getList().find((item) => item.slug === slug) ?? null;
    },
  };
}

export function createMockDataProvider(): DataProvider {
  return {
    people: createSlugCrudRepo<Person>(
      () => getStore().people,
      (v) => {
        getStore().people = v;
      },
      "person"
    ),
    publications: createSlugCrudRepo<Publication>(
      () => getStore().publications,
      (v) => {
        getStore().publications = v;
      },
      "pub"
    ),
    research: createSlugCrudRepo<ResearchArea>(
      () => getStore().research,
      (v) => {
        getStore().research = v;
      },
      "ra"
    ),
    projects: createSlugCrudRepo<Project>(
      () => getStore().projects,
      (v) => {
        getStore().projects = v;
      },
      "proj"
    ),
    resources: createSlugCrudRepo<Resource>(
      () => getStore().resources,
      (v) => {
        getStore().resources = v;
      },
      "res"
    ),
    news: createSlugCrudRepo<NewsItem>(
      () => getStore().news,
      (v) => {
        getStore().news = v;
      },
      "news"
    ),
    opportunities: createCrudRepo<Opportunity>(
      () => getStore().opportunities,
      (v) => {
        getStore().opportunities = v;
      },
      "opp"
    ),
    settings: {
      async getSiteSettings() {
        return { ...getStore().siteSettings };
      },
      async updateSiteSettings(patch) {
        getStore().siteSettings = {
          ...getStore().siteSettings,
          ...patch,
          updatedAt: new Date().toISOString(),
        };
        return { ...getStore().siteSettings };
      },
      async getAboutContent() {
        return { ...getStore().aboutContent };
      },
      async updateAboutContent(patch) {
        getStore().aboutContent = {
          ...getStore().aboutContent,
          ...patch,
          updatedAt: new Date().toISOString(),
        };
        return { ...getStore().aboutContent };
      },
    },
    submissions: {
      async getContactSubmissions() {
        return [...getStore().contactSubmissions];
      },
      async createContactSubmission(item) {
        const created: ContactSubmission = {
          ...item,
          id: `contact-${Date.now()}`,
          submittedAt: new Date().toISOString(),
        };
        getStore().contactSubmissions = [created, ...getStore().contactSubmissions];
        return created;
      },
      async getApplications() {
        return [...getStore().applications];
      },
      async createApplication(item) {
        const created: OpportunityApplication = {
          ...item,
          id: `app-${Date.now()}`,
          submittedAt: new Date().toISOString(),
        };
        getStore().applications = [created, ...getStore().applications];
        return created;
      },
    },
    users: {
      ...createCrudRepo<AdminUser>(
        () => getStore().users,
        (v) => {
          getStore().users = v;
        },
        "admin"
      ),
      async getByEmail(email: string) {
        return (
          getStore().users.find(
            (u) => u.email.toLowerCase() === email.toLowerCase()
          ) ?? null
        );
      },
    },
  };
}
