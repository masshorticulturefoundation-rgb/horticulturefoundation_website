import { describe, expect, it } from 'vitest';
import { groups } from '@/data/groups/groups';
import { projects } from '@/data/projects/projects';
import { validateGroups, validateProjects } from '@/lib/validate-data';

describe('Centralized data validation', () => {
  it('validates all group records without errors', () => {
    const result = validateGroups(groups);
    expect(result.errors).toEqual([]);
    expect(result.valid).toBe(true);
  });

  it('validates all project records without errors', () => {
    const result = validateProjects(projects);
    expect(result.errors).toEqual([]);
    expect(result.valid).toBe(true);
  });
});
