import { Mail } from "lucide-react";
import { defineArrayMember, defineField, defineType } from "sanity";

export const contactPage = defineType({
  name: "contactPage",
  title: "Contact Page",
  type: "document",
  icon: Mail,
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "channels", title: "Talk to us" },
    { name: "form", title: "Message form" },
    { name: "info", title: "Info cards" },
    { name: "testimonials", title: "Testimonials" },
    { name: "map", title: "Find us" },
  ],
  fields: [
    defineField({
      name: "hero",
      title: "Hero",
      description:
        "Phone, email and social links come from Site Settings so they stay consistent across the site.",
      type: "pageHero",
      group: "hero",
    }),

    defineField({
      name: "channelsHeading",
      title: "Heading",
      type: "localeString",
      group: "channels",
    }),

    defineField({
      name: "formHeading",
      title: "Heading",
      type: "localeString",
      group: "form",
    }),
    defineField({
      name: "formSubheading",
      title: "Sub-heading",
      type: "localeText",
      group: "form",
    }),

    defineField({
      name: "infoCards",
      title: "Info cards",
      type: "array",
      group: "info",
      of: [defineArrayMember({ type: "infoPanel" })],
    }),

    defineField({
      name: "testimonialsHeading",
      title: "Heading",
      type: "localeString",
      group: "testimonials",
    }),
    defineField({
      name: "testimonialsSubheading",
      title: "Sub-heading",
      type: "localeString",
      group: "testimonials",
    }),

    defineField({
      name: "mapHeading",
      title: "Heading",
      type: "localeString",
      group: "map",
    }),
    defineField({
      name: "mapLocation",
      title: "Map location",
      description:
        'What the map points to: an address or "latitude, longitude" coordinates, written the way you would search for it in Google Maps (e.g. "Șoseaua de Centură 29, Jilava" or "44.3335, 26.0786"). If empty, the address line below is used.',
      type: "string",
      group: "map",
    }),
    defineField({
      name: "mapZoom",
      title: "Map zoom",
      description:
        "1 shows the whole world, 20 shows single buildings. 15 is a good street-level default.",
      type: "number",
      group: "map",
      initialValue: 15,
      validation: (rule) => rule.min(1).max(20).integer(),
    }),
    defineField({
      name: "mapAddress",
      title: "Address line",
      description: "Shown under the map; clicking it opens the location in Google Maps.",
      type: "localeString",
      group: "map",
    }),
    // Superseded by the live map; kept hidden so existing content stays valid.
    defineField({
      name: "mapPlaceholder",
      title: "Placeholder message",
      type: "localeString",
      group: "map",
      hidden: true,
    }),
  ],
  preview: { prepare: () => ({ title: "Contact Page" }) },
});
