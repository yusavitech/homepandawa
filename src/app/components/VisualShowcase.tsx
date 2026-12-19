import DriftWall from './DriftWall';
import './DriftWall.css';


// Imports generated dynamically
import img1 from '../../assets/cabinet/02702143-1.jpg';
import img2 from '../../assets/cabinet/02702153-650x650.jpg';
import img3 from '../../assets/cabinet/02702809-1-650x650.jpg';
import img4 from '../../assets/cabinet/1380088840-650x650.jpg';
import img5 from '../../assets/chair/02702213-650x650.jpg';
import img6 from '../../assets/chair/02702930-650x650.jpg';
import img7 from '../../assets/chair/1380686619-650x650.jpg';
import img8 from '../../assets/chair/1532591640-650x650.jpg';
import img9 from '../../assets/chair/1565899437-650x650.jpg';
import img10 from '../../assets/chair/KL-J-010-A1-650x650.jpg';
import img11 from '../../assets/chair/x_0y_01458114406-650x650.jpg';
import img12 from '../../assets/dressoir/02703170-1-650x650.jpg';
import img13 from '../../assets/dressoir/02732018-1.jpg';
import img14 from '../../assets/dressoir/02732026-650x650.jpg';
import img15 from '../../assets/dressoir/MA-A-003-650x650.jpg';
import img16 from '../../assets/dressoir/TF-A-002-100-02732144-100x46x451-650x650.jpg';
import img17 from '../../assets/dressoir/TFA002-800-600x600.jpg';
import img18 from '../../assets/water sink/6a3d62e1-b9c4-496c-9132-a025c0627efb.jpg';
import img19 from '../../assets/water sink/8701061a-9a20-4757-a9df-0bb2bacd549d.jpg';
import img20 from '../../assets/water sink/8d9c2597-6d3d-472b-a82d-2cba04191bcf.jpg';
import img21 from '../../assets/water sink/a5d52f18-938e-4786-9764-f8f84bfb85bb.jpg';
import img22 from '../../assets/water sink/abbc1bbd-c466-4ce6-8d15-6de8fedae365.jpg';
import img23 from '../../assets/water sink/f074e6f2-a389-4b73-8f0e-dfe8252a78ae.jpg';

export const showcaseImages = [
  { image: img1, title: 'Cabinet 1' },
  { image: img2, title: 'Cabinet 2' },
  { image: img3, title: 'Cabinet 3' },
  { image: img4, title: 'Cabinet 4' },
  { image: img5, title: 'Chair 5' },
  { image: img6, title: 'Chair 6' },
  { image: img7, title: 'Chair 7' },
  { image: img8, title: 'Chair 8' },
  { image: img9, title: 'Chair 9' },
  { image: img10, title: 'Chair 10' },
  { image: img11, title: 'Chair 11' },
  { image: img12, title: 'Dressoir 12' },
  { image: img13, title: 'Dressoir 13' },
  { image: img14, title: 'Dressoir 14' },
  { image: img15, title: 'Dressoir 15' },
  { image: img16, title: 'Dressoir 16' },
  { image: img17, title: 'Dressoir 17' },
  { image: img18, title: 'Water sink 18' },
  { image: img19, title: 'Water sink 19' },
  { image: img20, title: 'Water sink 20' },
  { image: img21, title: 'Water sink 21' },
  { image: img22, title: 'Water sink 22' },
  { image: img23, title: 'Water sink 23' },
];

import { useTranslation } from 'react-i18next';
import { SectionHeader } from './catalogue';

/**
 * "Glimpse of Our Art": the layered 3D drifting gallery (perspective plane,
 * columns at different depths and speeds, soft faded edges, pointer parallax),
 * set on cream with the catalogue header.
 */
export function VisualShowcase() {
  const { t } = useTranslation();

  return (
    <section className="w-full relative bg-cream py-section-gap-mobile md:py-section-gap-desktop overflow-hidden border-y border-camel/40">
      <div className="relative z-10 px-6 lg:px-10 mb-12 md:mb-16">
        <SectionHeader title={t('showcase.title')} />
      </div>
      <div className="gallery-frame w-full h-[600px] md:h-[800px] relative">
        <DriftWall
          items={showcaseImages}
          direction="up"
          speed={0.7}
          columns={7}
          tileWidth={200}
          tileHeight={260}
          gap={12}
          radius={8}
          overlayColor="transparent"
          dim={1}
          grayscale={false}
          fade={0.25}
          label={t('showcase.label')}
          pauseLabel={t('showcase.pause')}
          playLabel={t('showcase.play')}
        />
      </div>
    </section>
  );
}

export default VisualShowcase;
