export interface CreateSubmissionType {
  title: string;
  description: string;
  websiteURL: string;
  recommendedCategory: string[] | undefined;
  previewImageKey: string | undefined;
  previewImageURL: string | undefined;
  userId: string;
}
