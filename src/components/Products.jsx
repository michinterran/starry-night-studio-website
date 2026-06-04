import ServiceSection from './ServiceSection.jsx';

export default function Products({ content, locale }) {
  return (
    <>
      <ProductSection
        id="magicsrt"
        content={content.magic}
        locale={locale}
      />

      <ProductSection
        id="stellara"
        content={content.stellara}
        locale={locale}
      />

      <ProductSection
        id="findly"
        content={content.findly}
        locale={locale}
      />
    </>
  );
}

function ProductSection(props) {
  return <ServiceSection {...props} />;
}
