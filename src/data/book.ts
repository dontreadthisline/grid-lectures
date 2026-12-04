export interface Lec {
  slug: string;
  no: string;      // 章序（罗马/数字）
  medal: string;   // 章徽字符
  title: string;
  latin: string;   // 拉丁小标
  gist: string;
}

export const lectures: Lec[] = [
  { slug: 'prologue',   no: '序', medal: '序', title: '开讲之前',       latin: 'PROLOGVS',  gist: '读法、记号与一条主线' },
  { slug: '01-origin',  no: '一', medal: '一', title: '问题的起源',     latin: 'DE ORTV',   gist: '连续的球面，离散的整数' },
  { slug: '02-tiles',   no: '二', medal: '二', title: '瓦片金字塔',     latin: 'DE TEGVLIS', gist: '为眼睛而切的四叉树' },
  { slug: '03-geohash', no: '三', medal: '三', title: 'Geohash',        latin: 'DE GEOHASH', gist: '一维化的代价' },
  { slug: '04-h3',      no: '四', medal: '四', title: 'H3 六边形',      latin: 'DE HEXAGONIS', gist: 'Uber 的球面答卷' },
  { slug: '05-arena',   no: '五', medal: '五', title: '三方对垒',       latin: 'COMPARATIO', gist: '同一场考试的三份答卷' },
  { slug: '06-choice',  no: '六', medal: '六', title: '选型讲义',       latin: 'DE ELECTV', gist: '决策树与典型场景' },
  { slug: '07-lab',     no: '七', medal: '七', title: '动手课',         latin: 'EXPERIMENTVM', gist: '把三种格网放到同一张桌上' },
];

export const site = {
  title: '铺满地球',
  subtitle: '瓦片、Geohash 与 H3 的格网原理讲义',
  base: '/lectures/',
};
