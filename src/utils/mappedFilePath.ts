import { CLOUD_FRONT_PATH } from '@/utils/constants';

export function mapFilePathToFullURL(path: string): string {
  if (!path) return "";

  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  return `${CLOUD_FRONT_PATH}${path}`;
}
