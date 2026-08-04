import { severityClasses, severityLabel, severityIcon, severityScore } from '../utils/severityColor'

/**
 * Returns all severity-related utilities for a given severity string.
 * Centralises the mapping so components don't import multiple utils.
 */
export function useDrugSeverity(severity) {
  return {
    classes: severityClasses(severity),
    label:   severityLabel(severity),
    icon:    severityIcon(severity),
    score:   severityScore(severity),
  }
}
