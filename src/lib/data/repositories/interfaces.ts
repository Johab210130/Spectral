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

export interface CrudRepository<T extends { id: string }> {
  getAll(): Promise<T[]>;
  getById(id: string): Promise<T | null>;
  create(item: Omit<T, "id" | "createdAt" | "updatedAt">): Promise<T>;
  update(id: string, patch: Partial<T>): Promise<T | null>;
  delete(id: string): Promise<boolean>;
}

export interface SlugCrudRepository<T extends { id: string; slug: string }>
  extends CrudRepository<T> {
  getBySlug(slug: string): Promise<T | null>;
}

export type PeopleRepository = SlugCrudRepository<Person>;
export type PublicationsRepository = SlugCrudRepository<Publication>;
export type ResearchRepository = SlugCrudRepository<ResearchArea>;
export type ProjectsRepository = SlugCrudRepository<Project>;
export type ResourcesRepository = SlugCrudRepository<Resource>;
export type NewsRepository = SlugCrudRepository<NewsItem>;
export type OpportunitiesRepository = CrudRepository<Opportunity>;

export interface SettingsRepository {
  getSiteSettings(): Promise<SiteSettings>;
  updateSiteSettings(patch: Partial<SiteSettings>): Promise<SiteSettings>;
  getAboutContent(): Promise<AboutContent>;
  updateAboutContent(patch: Partial<AboutContent>): Promise<AboutContent>;
}

export interface SubmissionsRepository {
  getContactSubmissions(): Promise<ContactSubmission[]>;
  createContactSubmission(
    item: Omit<ContactSubmission, "id" | "submittedAt">
  ): Promise<ContactSubmission>;
  getApplications(): Promise<OpportunityApplication[]>;
  createApplication(
    item: Omit<OpportunityApplication, "id" | "submittedAt">
  ): Promise<OpportunityApplication>;
}

export interface UsersRepository {
  getAll(): Promise<AdminUser[]>;
  getById(id: string): Promise<AdminUser | null>;
  getByEmail(email: string): Promise<AdminUser | null>;
  create(item: Omit<AdminUser, "id" | "createdAt" | "updatedAt">): Promise<AdminUser>;
  update(id: string, patch: Partial<AdminUser>): Promise<AdminUser | null>;
  delete(id: string): Promise<boolean>;
}

export interface DataProvider {
  people: PeopleRepository;
  publications: PublicationsRepository;
  research: ResearchRepository;
  projects: ProjectsRepository;
  resources: ResourcesRepository;
  news: NewsRepository;
  opportunities: OpportunitiesRepository;
  settings: SettingsRepository;
  submissions: SubmissionsRepository;
  users: UsersRepository;
}
