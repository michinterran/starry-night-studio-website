import ServiceSection from './ServiceSection.jsx';

export default function Products({ content, locale }) {
  return (
    <>
      <ServiceSection
        id="magicsrt"
        content={content.magic}
        locale={locale}
      />

      <ServiceSection
        id="stellara"
        content={content.stellara}
        locale={locale}
      />

      <ServiceSection
        id="findly"
        content={content.findly}
        locale={locale}
      />
    </>
  );
}
