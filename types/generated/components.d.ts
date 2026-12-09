import type { Schema, Struct } from '@strapi/strapi';

export interface BannerBannerCotizar extends Struct.ComponentSchema {
  collectionName: 'components_banner_banner_cotizars';
  info: {
    displayName: 'bannerCotizar';
    icon: 'monitor';
  };
  attributes: {
    backgroundColor: Schema.Attribute.String;
    backgroundImage: Schema.Attribute.Media<'images'>;
    button: Schema.Attribute.Component<'shared.button', true>;
    description: Schema.Attribute.Text;
    isBackgroundImage: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    phone: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface BannerBannerFlotilla extends Struct.ComponentSchema {
  collectionName: 'components_banner_banner_flotillas';
  info: {
    displayName: 'bannerFlotilla';
  };
  attributes: {
    button: Schema.Attribute.Component<'shared.button', false>;
    description: Schema.Attribute.Text;
    service_features: Schema.Attribute.Relation<
      'oneToMany',
      'api::service-feature.service-feature'
    >;
    title: Schema.Attribute.String;
  };
}

export interface CommonLink extends Struct.ComponentSchema {
  collectionName: 'components_common_links';
  info: {
    displayName: 'link';
  };
  attributes: {
    isExternal: Schema.Attribute.Boolean;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface FormFormField extends Struct.ComponentSchema {
  collectionName: 'components_form_form_fields';
  info: {
    displayName: 'Form-Field';
  };
  attributes: {
    isRequired: Schema.Attribute.Boolean & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    placeholder: Schema.Attribute.String;
    SelectOptions: Schema.Attribute.Component<'form.select-options', true>;
    type: Schema.Attribute.Enumeration<
      ['text', 'email', 'tel', 'textarea', 'select', 'check']
    > &
      Schema.Attribute.Required;
    widthInput: Schema.Attribute.Enumeration<
      ['w-33', 'w-50', 'w-66', 'w-100']
    > &
      Schema.Attribute.Required;
  };
}

export interface FormSelectOptions extends Struct.ComponentSchema {
  collectionName: 'components_form_select_options';
  info: {
    displayName: 'SelectOptions';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsAboutUsSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_about_us_sections';
  info: {
    displayName: 'AboutUsSection';
    icon: 'pin';
  };
  attributes: {
    Capabilities: Schema.Attribute.Component<
      'shared.technical-attribute',
      true
    >;
    description: Schema.Attribute.RichText;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsAccessPortSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_access_port_sections';
  info: {
    displayName: 'AccessPortSection';
    icon: 'puzzle';
  };
  attributes: {
    access_ports: Schema.Attribute.Relation<
      'oneToMany',
      'api::access-port.access-port'
    >;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SectionsAffiliations extends Struct.ComponentSchema {
  collectionName: 'components_sections_affiliations';
  info: {
    displayName: 'Affiliations';
    icon: 'crown';
  };
  attributes: {
    button: Schema.Attribute.Component<'shared.button', false>;
    descriptionVykon: Schema.Attribute.Text;
    service_tags: Schema.Attribute.Relation<
      'oneToMany',
      'api::service-tag.service-tag'
    >;
    titleAffiliations: Schema.Attribute.String;
    titleVykon: Schema.Attribute.String;
  };
}

export interface SectionsCardButtonServices extends Struct.ComponentSchema {
  collectionName: 'components_sections_card_button_services';
  info: {
    displayName: 'ServicesSection';
    icon: 'dashboard';
  };
  attributes: {
    button: Schema.Attribute.Component<'shared.button', false>;
    description: Schema.Attribute.Text;
    descriptionWarning: Schema.Attribute.String;
    features: Schema.Attribute.Component<'shared.features-basic', true>;
    service_vykons: Schema.Attribute.Relation<
      'oneToMany',
      'api::service-vykon.service-vykon'
    >;
    title: Schema.Attribute.String;
  };
}

export interface SectionsCardFlotilla extends Struct.ComponentSchema {
  collectionName: 'components_sections_card_flotillas';
  info: {
    displayName: 'FleetSection';
    icon: 'car';
  };
  attributes: {
    description: Schema.Attribute.Text;
    fleet_units: Schema.Attribute.Relation<
      'oneToMany',
      'api::fleet-unit.fleet-unit'
    >;
    title: Schema.Attribute.String;
  };
}

export interface SectionsConfiguration extends Struct.ComponentSchema {
  collectionName: 'components_sections_configurations';
  info: {
    displayName: 'Configuration';
  };
  attributes: {
    attributes: Schema.Attribute.Component<'shared.attribute', true>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsCorridorSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_corridor_sections';
  info: {
    displayName: 'CorridorSection';
    icon: 'bulletList';
  };
  attributes: {
    corridors: Schema.Attribute.Relation<'oneToMany', 'api::corridor.corridor'>;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SectionsEquipmentSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_equipment_sections';
  info: {
    displayName: 'EquipmentSection';
    icon: 'shoppingCart';
  };
  attributes: {
    description: Schema.Attribute.Text;
    equipment_for_sales: Schema.Attribute.Relation<
      'oneToMany',
      'api::equipment-for-sale.equipment-for-sale'
    >;
    title: Schema.Attribute.String;
  };
}

export interface SectionsFeature extends Struct.ComponentSchema {
  collectionName: 'components_sections_features';
  info: {
    displayName: 'Feature';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::strapi-lucide-icons.icon'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsFormSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_form_sections';
  info: {
    displayName: 'FormSection';
    icon: 'stack';
  };
  attributes: {
    description: Schema.Attribute.Text;
    form: Schema.Attribute.Relation<'oneToOne', 'api::form.form'>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsGallerySection extends Struct.ComponentSchema {
  collectionName: 'components_sections_gallery_sections';
  info: {
    displayName: 'GallerySection';
    icon: 'landscape';
  };
  attributes: {
    description: Schema.Attribute.Text;
    gallery_items: Schema.Attribute.Relation<
      'oneToMany',
      'api::gallery-item.gallery-item'
    >;
    title: Schema.Attribute.String;
  };
}

export interface SectionsHeroSections extends Struct.ComponentSchema {
  collectionName: 'components_sections_hero_sections';
  info: {
    displayName: 'HeroSections';
    icon: 'layout';
  };
  attributes: {
    BreadCrumbs: Schema.Attribute.Component<'common.link', true>;
    button: Schema.Attribute.Component<'shared.button', true>;
    height: Schema.Attribute.Integer;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.Component<'shared.heading', false>;
  };
}

export interface SectionsIdentitySection extends Struct.ComponentSchema {
  collectionName: 'components_sections_identity_sections';
  info: {
    displayName: 'IdentitySection';
    icon: 'file';
  };
  attributes: {
    Identity: Schema.Attribute.Component<'shared.identity', true>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsIndustrySection extends Struct.ComponentSchema {
  collectionName: 'components_sections_industry_sections';
  info: {
    displayName: 'IndustrySection';
    icon: 'gate';
  };
  attributes: {
    description: Schema.Attribute.Text;
    industries: Schema.Attribute.Relation<
      'oneToMany',
      'api::industry.industry'
    >;
    title: Schema.Attribute.String;
  };
}

export interface SectionsMapSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_map_sections';
  info: {
    displayName: 'MapSection';
    icon: 'grid';
  };
  attributes: {
    button: Schema.Attribute.Component<'shared.button', true>;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    imageMap: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    Locations: Schema.Attribute.Component<'sections.routes-section', true>;
    mapPosition: Schema.Attribute.Enumeration<['left', 'right']> &
      Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsPropositionSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_proposition_sections';
  info: {
    displayName: 'PropositionSection';
    icon: 'layout';
  };
  attributes: {
    description: Schema.Attribute.String;
    descriptionProyects: Schema.Attribute.Text;
    descriptionTags: Schema.Attribute.Text;
    service_features: Schema.Attribute.Relation<
      'oneToMany',
      'api::service-feature.service-feature'
    >;
    service_tags: Schema.Attribute.Relation<
      'oneToMany',
      'api::service-tag.service-tag'
    >;
    title: Schema.Attribute.String;
    titleProyects: Schema.Attribute.String;
  };
}

export interface SectionsRelatedSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_related_sections';
  info: {
    displayName: 'RelatedSection';
    icon: 'heart';
  };
  attributes: {
    description: Schema.Attribute.Text;
    service_vykons: Schema.Attribute.Relation<
      'oneToMany',
      'api::service-vykon.service-vykon'
    >;
    title: Schema.Attribute.String;
  };
}

export interface SectionsRoutesSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_routes_sections';
  info: {
    displayName: 'locations';
    icon: 'grid';
  };
  attributes: {
    operational_locations: Schema.Attribute.Relation<
      'oneToMany',
      'api::operational-location.operational-location'
    >;
    title: Schema.Attribute.String;
  };
}

export interface SectionsTabSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_tab_sections';
  info: {
    displayName: 'TabSection';
    icon: 'command';
  };
  attributes: {
    tab_items: Schema.Attribute.Relation<'oneToMany', 'api::tab-item.tab-item'>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsTitleSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_title_sections';
  info: {
    displayName: 'TitleSection';
    icon: 'pencil';
  };
  attributes: {
    description: Schema.Attribute.Text;
    IsFeatures: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    service_features: Schema.Attribute.Relation<
      'oneToMany',
      'api::service-feature.service-feature'
    >;
    service_tags: Schema.Attribute.Relation<
      'oneToMany',
      'api::service-tag.service-tag'
    >;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedAddress extends Struct.ComponentSchema {
  collectionName: 'components_shared_addresses';
  info: {
    displayName: 'Address';
    icon: 'earth';
  };
  attributes: {
    addressCountry: Schema.Attribute.String;
    addressLocality: Schema.Attribute.Text;
    addressRegion: Schema.Attribute.Text;
    postalCode: Schema.Attribute.String;
    streetAddress: Schema.Attribute.Text;
  };
}

export interface SharedAttribute extends Struct.ComponentSchema {
  collectionName: 'components_shared_attributes';
  info: {
    description: 'Flexible label/value data for service cards and detail pages';
    displayName: 'Attribute';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    showOnCard: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedButton extends Struct.ComponentSchema {
  collectionName: 'components_shared_buttons';
  info: {
    displayName: 'Button';
  };
  attributes: {
    backgroundColor: Schema.Attribute.String;
    borderColor: Schema.Attribute.String;
    colorText: Schema.Attribute.String;
    icon: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::strapi-lucide-icons.icon'>;
    iconImage: Schema.Attribute.Media<'images'>;
    isBorder: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    isIconImage: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    Label: Schema.Attribute.String & Schema.Attribute.Required;
    Primary: Schema.Attribute.Boolean & Schema.Attribute.Required;
    Target: Schema.Attribute.Enumeration<['samePage', 'newPage']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'samePage'>;
    Url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedCardHighlight extends Struct.ComponentSchema {
  collectionName: 'components_shared_card_highlights';
  info: {
    description: 'Short data shown on service cards, for example capacity or axles';
    displayName: 'Card highlight';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedFeature extends Struct.ComponentSchema {
  collectionName: 'components_shared_features';
  info: {
    displayName: 'Specifications';
    icon: 'bulletList';
  };
  attributes: {
    order: Schema.Attribute.Integer;
    title: Schema.Attribute.String;
    type: Schema.Attribute.Enumeration<['m', 't']>;
    value: Schema.Attribute.Decimal;
  };
}

export interface SharedFeaturesBasic extends Struct.ComponentSchema {
  collectionName: 'components_shared_features_basics';
  info: {
    displayName: 'featuresBasic';
    icon: 'bulletList';
  };
  attributes: {
    icon: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::strapi-lucide-icons.icon'>;
    title: Schema.Attribute.String;
  };
}

export interface SharedGallery extends Struct.ComponentSchema {
  collectionName: 'components_shared_galleries';
  info: {
    displayName: 'Gallery';
    icon: 'landscape';
  };
  attributes: {
    gallery_items: Schema.Attribute.Relation<
      'oneToMany',
      'api::gallery-item.gallery-item'
    >;
  };
}

export interface SharedGalleryItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_gallery_items';
  info: {
    displayName: 'GalleryItem';
    icon: 'landscape';
  };
  attributes: {
    GalleryImages: Schema.Attribute.Media<'images', true> &
      Schema.Attribute.Required;
    order: Schema.Attribute.Integer;
  };
}

export interface SharedHeading extends Struct.ComponentSchema {
  collectionName: 'components_shared_headings';
  info: {
    displayName: 'heading';
  };
  attributes: {
    description: Schema.Attribute.Text;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    labelRed: Schema.Attribute.String;
    titleRed: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface SharedIdentity extends Struct.ComponentSchema {
  collectionName: 'components_shared_identities';
  info: {
    displayName: 'Identity';
  };
  attributes: {
    description: Schema.Attribute.Text;
    features: Schema.Attribute.Component<'shared.features-basic', true>;
    title: Schema.Attribute.String;
  };
}

export interface SharedMetaSocial extends Struct.ComponentSchema {
  collectionName: 'components_shared_meta_socials';
  info: {
    displayName: 'Meta Social';
    icon: 'user';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    socialNetwork: Schema.Attribute.Enumeration<
      ['Facebook', 'Twitter', 'LinkedIn', 'Other']
    >;
    title: Schema.Attribute.String;
  };
}

export interface SharedNavigationItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_navigation_items';
  info: {
    description: 'Menu link managed by marketing';
    displayName: 'Navigation item';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'Seo';
    icon: 'hashtag';
  };
  attributes: {
    canonicalURL: Schema.Attribute.String;
    keywords: Schema.Attribute.String;
    metaDescription: Schema.Attribute.Text;
    metaImage: Schema.Attribute.Media<'images'>;
    metaRobots: Schema.Attribute.Text;
    metaSocial: Schema.Attribute.Component<'shared.meta-social', true>;
    metaTitle: Schema.Attribute.String;
    metaViewport: Schema.Attribute.Text;
    structureData: Schema.Attribute.JSON;
  };
}

export interface SharedSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_social_links';
  info: {
    displayName: 'Social Link';
    icon: 'thumbUp';
  };
  attributes: {
    platform: Schema.Attribute.Enumeration<
      ['Facebook', 'Instagram', 'LinkedIn', 'Youtube', 'TikTok', 'X']
    >;
    url: Schema.Attribute.String;
  };
}

export interface SharedTag extends Struct.ComponentSchema {
  collectionName: 'components_shared_tags';
  info: {
    description: 'Simple labels such as Excavadoras, Gr\u00FAas or Equipo minero';
    displayName: 'Service tag';
  };
  attributes: {
    icon: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::strapi-lucide-icons.icon'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
  };
}

export interface SharedTechnicalAttribute extends Struct.ComponentSchema {
  collectionName: 'components_shared_technical_attributes';
  info: {
    description: 'Technical data shown in the service detail page';
    displayName: 'Our Capabilities';
  };
  attributes: {
    description: Schema.Attribute.Text;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface TableTable extends Struct.ComponentSchema {
  collectionName: 'components_table_tables';
  info: {
    displayName: 'Table';
    icon: 'apps';
  };
  attributes: {
    description: Schema.Attribute.Text;
    headers: Schema.Attribute.Component<'table.table-header', true>;
    rows: Schema.Attribute.Component<'table.table-row', true>;
    title: Schema.Attribute.String;
  };
}

export interface TableTableCell extends Struct.ComponentSchema {
  collectionName: 'components_table_table_cells';
  info: {
    displayName: 'table-cell';
  };
  attributes: {
    label: Schema.Attribute.String;
  };
}

export interface TableTableHeader extends Struct.ComponentSchema {
  collectionName: 'components_table_table_headers';
  info: {
    displayName: 'table-header';
  };
  attributes: {
    lable: Schema.Attribute.String;
  };
}

export interface TableTableRow extends Struct.ComponentSchema {
  collectionName: 'components_table_table_rows';
  info: {
    displayName: 'Table-row';
  };
  attributes: {
    cells: Schema.Attribute.Component<'table.table-cell', true>;
    internalName: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'banner.banner-cotizar': BannerBannerCotizar;
      'banner.banner-flotilla': BannerBannerFlotilla;
      'common.link': CommonLink;
      'form.form-field': FormFormField;
      'form.select-options': FormSelectOptions;
      'sections.about-us-section': SectionsAboutUsSection;
      'sections.access-port-section': SectionsAccessPortSection;
      'sections.affiliations': SectionsAffiliations;
      'sections.card-button-services': SectionsCardButtonServices;
      'sections.card-flotilla': SectionsCardFlotilla;
      'sections.configuration': SectionsConfiguration;
      'sections.corridor-section': SectionsCorridorSection;
      'sections.equipment-section': SectionsEquipmentSection;
      'sections.feature': SectionsFeature;
      'sections.form-section': SectionsFormSection;
      'sections.gallery-section': SectionsGallerySection;
      'sections.hero-sections': SectionsHeroSections;
      'sections.identity-section': SectionsIdentitySection;
      'sections.industry-section': SectionsIndustrySection;
      'sections.map-section': SectionsMapSection;
      'sections.proposition-section': SectionsPropositionSection;
      'sections.related-section': SectionsRelatedSection;
      'sections.routes-section': SectionsRoutesSection;
      'sections.tab-section': SectionsTabSection;
      'sections.title-section': SectionsTitleSection;
      'shared.address': SharedAddress;
      'shared.attribute': SharedAttribute;
      'shared.button': SharedButton;
      'shared.card-highlight': SharedCardHighlight;
      'shared.feature': SharedFeature;
      'shared.features-basic': SharedFeaturesBasic;
      'shared.gallery': SharedGallery;
      'shared.gallery-item': SharedGalleryItem;
      'shared.heading': SharedHeading;
      'shared.identity': SharedIdentity;
      'shared.meta-social': SharedMetaSocial;
      'shared.navigation-item': SharedNavigationItem;
      'shared.seo': SharedSeo;
      'shared.social-link': SharedSocialLink;
      'shared.tag': SharedTag;
      'shared.technical-attribute': SharedTechnicalAttribute;
      'table.table': TableTable;
      'table.table-cell': TableTableCell;
      'table.table-header': TableTableHeader;
      'table.table-row': TableTableRow;
    }
  }
}
