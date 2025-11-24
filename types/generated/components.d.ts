import type { Schema, Struct } from '@strapi/strapi';

export interface NestedHowToStep extends Struct.ComponentSchema {
  collectionName: 'components_nested_how_to_steps';
  info: {
    displayName: 'HowTo_Step';
  };
  attributes: {
    explainer: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    media: Schema.Attribute.Media<'images' | 'files'>;
    stepName: Schema.Attribute.String;
  };
}

export interface NestedHowToSupply extends Struct.ComponentSchema {
  collectionName: 'components_nested_how_to_supplies';
  info: {
    displayName: 'HowTo_Supply';
  };
  attributes: {
    supply: Schema.Attribute.Component<'unit.text-fied', true>;
  };
}

export interface NestedHowToTool extends Struct.ComponentSchema {
  collectionName: 'components_nested_how_to_tools';
  info: {
    displayName: 'HowTo_Tool';
  };
  attributes: {
    name: Schema.Attribute.Component<'unit.text-fied', true>;
  };
}

export interface SchemaArticleSchema extends Struct.ComponentSchema {
  collectionName: 'components_schema_article_schemas';
  info: {
    displayName: 'articleSchema';
  };
  attributes: {
    alternativeHeadline: Schema.Attribute.String;
    articleSection: Schema.Attribute.String;
    articleType: Schema.Attribute.Enumeration<['BlogPosting', 'NewsArticle']>;
    isAccessibleForFree: Schema.Attribute.Boolean;
    wordCount: Schema.Attribute.Integer;
  };
}

export interface SchemaAuthorSchema extends Struct.ComponentSchema {
  collectionName: 'components_schema_author_schemas';
  info: {
    displayName: 'AuthorSchema';
  };
  attributes: {
    authorUrl: Schema.Attribute.String & Schema.Attribute.Required;
    jobTitle: Schema.Attribute.String & Schema.Attribute.Required;
    linkedInUrl: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    profileImage: Schema.Attribute.Media<'images' | 'files'>;
    worksForOrganization: Schema.Attribute.String & Schema.Attribute.Required;
    worksForUrl: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SchemaSchemaHowTo extends Struct.ComponentSchema {
  collectionName: 'components_schema_schema_how_tos';
  info: {
    displayName: 'howToSchema';
  };
  attributes: {
    howToName: Schema.Attribute.String;
    howToSummary: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    stepList: Schema.Attribute.Component<'nested.how-to-step', true>;
    supplyList: Schema.Attribute.Component<'nested.how-to-supply', true>;
    toolList: Schema.Attribute.Component<'nested.how-to-tool', true>;
    totalTime: Schema.Attribute.String;
  };
}

export interface SchemaSchemaReview extends Struct.ComponentSchema {
  collectionName: 'components_schema_schema_reviews';
  info: {
    displayName: 'reviewSchema';
  };
  attributes: {
    bestRating: Schema.Attribute.Integer;
    cons: Schema.Attribute.Component<'unit.text-fied', true>;
    datePublished: Schema.Attribute.Date;
    itemReviewed: Schema.Attribute.String;
    pros: Schema.Attribute.Component<'unit.text-fied', true>;
    ratingValue: Schema.Attribute.Decimal;
    reviewBody: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    worstRating: Schema.Attribute.Integer;
  };
}

export interface SchemaTechArticle extends Struct.ComponentSchema {
  collectionName: 'components_schema_tech_articles';
  info: {
    displayName: 'techArticleSchema';
  };
  attributes: {
    aboutProduct: Schema.Attribute.String;
    dependencies: Schema.Attribute.Component<'unit.text-fied', true>;
    operatingSystem: Schema.Attribute.Component<'unit.text-fied', true>;
    proficiencyLevel: Schema.Attribute.Enumeration<
      ['Beginner', 'Intermediate', 'Expert']
    >;
    programmingLanguage: Schema.Attribute.String;
    runtimePlatform: Schema.Attribute.String;
  };
}

export interface SharedFaqs extends Struct.ComponentSchema {
  collectionName: 'components_shared_faqs';
  info: {
    displayName: 'faqs';
  };
  attributes: {
    faqs: Schema.Attribute.Component<'unit.faq', true>;
    title: Schema.Attribute.String;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    noFollow: Schema.Attribute.Boolean;
    noIndex: Schema.Attribute.Boolean;
    ogDescription: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    ogImage: Schema.Attribute.Media<'images' | 'files'>;
    ogTitle: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    twitterCardType: Schema.Attribute.Enumeration<
      ['summary', 'summary_large_image']
    > &
      Schema.Attribute.DefaultTo<'summary_large_image'>;
  };
}

export interface SharedSocialLinks extends Struct.ComponentSchema {
  collectionName: 'components_shared_social_links';
  info: {
    displayName: 'socialLinks';
  };
  attributes: {
    platform: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface UnitFaq extends Struct.ComponentSchema {
  collectionName: 'components_unit_faqs';
  info: {
    displayName: 'faq';
  };
  attributes: {
    answer: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    question: Schema.Attribute.String;
  };
}

export interface UnitTextFied extends Struct.ComponentSchema {
  collectionName: 'components_unit_text_fieds';
  info: {
    displayName: 'textFied';
  };
  attributes: {
    name: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'nested.how-to-step': NestedHowToStep;
      'nested.how-to-supply': NestedHowToSupply;
      'nested.how-to-tool': NestedHowToTool;
      'schema.article-schema': SchemaArticleSchema;
      'schema.author-schema': SchemaAuthorSchema;
      'schema.schema-how-to': SchemaSchemaHowTo;
      'schema.schema-review': SchemaSchemaReview;
      'schema.tech-article': SchemaTechArticle;
      'shared.faqs': SharedFaqs;
      'shared.seo': SharedSeo;
      'shared.social-links': SharedSocialLinks;
      'unit.faq': UnitFaq;
      'unit.text-fied': UnitTextFied;
    }
  }
}
