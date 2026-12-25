import TagInformative from './Informative';
import Tag from './Tag';

export type { TagInformativeProps } from './Informative';
export type { TagProps } from './Tag';

export default Object.assign(Tag, { Informative: TagInformative });
