import { definePlatform } from '@unbound-app/api/native';

import * as ios from '~/native/ios/bubbles';

/** The message bubbles; iOS only. */
export const bubbles: typeof ios = definePlatform({ ios });
