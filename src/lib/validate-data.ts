import type { Group, Project } from '@/types';

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export interface DataValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateUniqueSlugsAndIds(
  items: ReadonlyArray<{ id: string; slug: string }>,
  entityName: string,
): string[] {
  const errors: string[] = [];
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();

  for (const item of items) {
    if (!item.id.trim()) {
      errors.push(`${entityName}: item is missing a non-empty id.`);
    } else if (seenIds.has(item.id)) {
      errors.push(`${entityName}: duplicate id "${item.id}".`);
    } else {
      seenIds.add(item.id);
    }

    if (!item.slug.trim()) {
      errors.push(`${entityName}: item "${item.id}" is missing a slug.`);
    } else if (!SLUG_PATTERN.test(item.slug)) {
      errors.push(
        `${entityName}: slug "${item.slug}" must be lowercase kebab-case.`,
      );
    } else if (seenSlugs.has(item.slug)) {
      errors.push(`${entityName}: duplicate slug "${item.slug}".`);
    } else {
      seenSlugs.add(item.slug);
    }
  }

  return errors;
}

export function validateProjects(projects: readonly Project[]): DataValidationResult {
  const errors = validateUniqueSlugsAndIds(projects, 'Project');
  for (const project of projects) {
    if (!project.title.trim()) {
      errors.push(`Project "${project.id}": title is required.`);
    }
    if (!project.description.trim()) {
      errors.push(`Project "${project.id}": description is required.`);
    }
  }
  return { valid: errors.length === 0, errors };
}

export function validateGroups(groups: readonly Group[]): DataValidationResult {
  const errors = validateUniqueSlugsAndIds(groups, 'Group');
  for (const group of groups) {
    if (!group.name.trim()) {
      errors.push(`Group "${group.id}": name is required.`);
    }
    if (!group.description.trim()) {
      errors.push(`Group "${group.id}": description is required.`);
    }
    if (!group.galleryTag.trim()) {
      errors.push(`Group "${group.id}": galleryTag is required.`);
    }
  }
  return { valid: errors.length === 0, errors };
}
