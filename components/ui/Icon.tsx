import {
  Award, BadgeCheck, BookOpen, Box, Boxes, Building2, Cake, Check, Clock, Coffee, Cookie, Cpu, Droplets, Factory, FileText, FlaskConical,
  Gem, Gift, Globe, Headphones, Layers, Leaf, Mail, MapPin, Palette, Package, PackageCheck, PackageOpen, PenTool, Phone, Pill, Pizza, Printer,
  Recycle, Ruler, Scissors, ScrollText, ShieldCheck, Shirt, ShoppingBag, Sparkles, Sprout, Star, Stamp, Tag, Timer, Truck, Utensils, Wand2,
  Wine, Zap, Sofa, Smartphone, Baby, Apple, type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Award, BadgeCheck, BookOpen, Box, Boxes, Building2, Cake, Check, Clock, Coffee, Cookie, Cpu, Droplets, Factory, FileText, FlaskConical,
  Gem, Gift, Globe, Headphones, Layers, Leaf, Mail, MapPin, Palette, Package, PackageCheck, PackageOpen, PenTool, Phone, Pill, Pizza, Printer,
  Recycle, Ruler, Scissors, ScrollText, ShieldCheck, Shirt, ShoppingBag, Sparkles, Sprout, Star, Stamp, Tag, Timer, Truck, Utensils, Wand2,
  Wine, Zap, Sofa, Smartphone, Baby, Apple,
};

export function Icon({ name, className, strokeWidth = 1.8 }: { name: string; className?: string; strokeWidth?: number }) {
  const C = icons[name] ?? Package;
  return <C className={className} strokeWidth={strokeWidth} aria-hidden />;
}
