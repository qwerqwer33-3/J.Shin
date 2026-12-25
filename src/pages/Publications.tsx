import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Calendar, Users, ChevronDown } from 'lucide-react';
const MY_NAME = "Jeu Shin";
const Publications = () => {
  const [selectedCategory, setSelectedCategory] = useState('journal');
  const [expandedPublications, setExpandedPublications] = useState<Set<string>>(() => new Set());
  const toggleDetails = (title: string) => {
    setExpandedPublications(current => {
      const next = new Set(current);
      if (next.has(title)) {
        next.delete(title);
      } else {
        next.add(title);
      }
      return next;
    });
  };
  const publications = [
  // Journal Papers
  {
    title: "Thermal expansion-matched glaze frit enables structurally robust and highly conductive NASICON electrolytes for solid-state sodium batteries",
    authors: ["Gunhee Park†", "Byeong-Jun Ahn†", "Jeu Shin", "Ki Sang Baek", "Il-Seop Jang", "Eun-Hye Kim", "Junho Bang", "Yong Seok Choi", "Sung Beom Cho*", "Yun Chan Kang*", "Jinyoung Chun*"],
    venue: "Chemical Engineering Journal, Article 185531 (IF: 12.5, JCR: 6.8%)",
    year: "2027",
    type: "journal",
    status: "published",
    keywords: ["NASICON", "Solid-state sodium batteries", "Glaze frit", "Thermal expansion", "Ionic conductivity"],
    link: "https://doi.org/10.1016/j.cej.2026.185531"
  }, {
    title: "Multi-scale mechanical-electrochemical coupled modeling of stress generation and its impact on different battery cell geometries",
    authors: ["Jeu Shin†", "Yoon Koo Lee*"],
    venue: "Journal of Power Sources (IF: 8.1)",
    year: "2024",
    type: "journal",
    status: "published",
    keywords: ["Multi-scale modeling", "Battery geometry", "Stress analysis", "Electrochemical coupling", "Performance analysis"],
    link: "https://doi.org/10.1016/j.jpowsour.2024.234064"
  }, {
    title: "Adsorption-Regulated Interfacial Activator for Li-Plating-Tolerant High-Energy-Density Silicon/Graphite Anodes",
    authors: ["Seungeun Yu†", "Jinhyung Kim†", "Jeu Shin†", "Minseok Kim", "Jungmin Lee", "Subi Yang", "Seungho Lee", "San Moon", "Seho Sun", "Patrick Joohyun Kim", "Chanho Kim", "Sung Beom Cho*", "Junghyun Choi*", "Dongsoo Lee*"],
    venue: "Chemical Engineering Journal (IF: 12.5, JCR: 6.8%)",
    year: "2026",
    type: "journal",
    status: "published",
    keywords: ["Silicon/graphite anode", "Li plating tolerance", "Interfacial activator", "High-energy-density anodes", "Adsorption regulation"],
    link: "https://doi.org/10.1016/j.cej.2026.184201"
  }, {
    title: "Multi-scale design optimization for shared autonomous electric vehicle system considering dynamic battery degradation",
    authors: ["Dongeon Lee†", "Ungki Lee†", "Jeu Shin", "Yoon Koo Lee*", "Namwoo Kang*"],
    venue: "Under Review",
    year: "-",
    type: "journal",
    status: "under_review",
    keywords: ["Multi-scale optimization", "Shared autonomous electric vehicle", "Battery degradation", "Design optimization", "System integration"],
    link: "#"
  },
  // Conference Papers
  {
    title: "Multi-Method Screening of Chemically Inert Oxide Anode Coating Layers for Lithium Metal and All-Solid-State Batteries",
    authors: ["Jeu Shin", "Dong Won Jeon", "Sung Beom Cho"],
    venue: "2026 Spring Academic Conference, The Korean Ceramic Society",
    year: "2026",
    type: "conference",
    status: "presented",
    keywords: ["All-solid-state battery", "Anode coating", "High-throughput screening", "Lithium metal", "Oxide materials"],
    link: "#"
  }, {
    title: "Multiscale Understanding of Solvent-Free Dry Electrode Processing",
    authors: ["Jeu Shin", "Jun Hyuk Kang", "Sung Beom Cho"],
    venue: "2026 Spring Academic Conference, The Korean Ceramic Society",
    year: "2026",
    type: "conference",
    status: "presented",
    keywords: ["Dry electrode", "PTFE fibrillation", "Multiscale modeling", "Bayesian optimization", "Electrode processing"],
    link: "#"
  }, {
    title: "Role of Ion Distribution in Droplet-Based Hydrovoltaic Energy Harvesting",
    authors: ["Jeu Shin", "Min Sung Kang", "Sung Beom Cho"],
    venue: "2026 Spring Academic Conference, The Korean Energy Society",
    year: "2026",
    type: "conference",
    status: "presented",
    keywords: ["Hydrovoltaic", "Ion distribution", "Porous media", "Electrostatics", "Energy harvesting"],
    link: "#"
  }, {
    title: "Multiscale insights into PTFE Fibrillation in Dry Electrode Processing",
    authors: ["Jeu Shin", "Jun Hyuk Kang", "Sung Beom Cho"],
    venue: "2026 Spring Academic Conference, The Korean Energy Society",
    year: "2026",
    type: "conference",
    status: "presented",
    keywords: ["Dry electrode", "PTFE fibrillation", "Multiscale optimization", "Bayesian optimization", "Electrochemical validation"],
    link: "#"
  }, {
    title: "Development of a Cell-Vehicle-Operations Multi-scale Design Optimization Framework for SAEVs",
    authors: ["Jeu Shin", "Dongeon Lee", "Ungki Lee", "Namwoo Kang", "Yoon Koo Lee"],
    venue: "2025 Fall Academic Conference, The Korean Society of Automotive Engineers",
    year: "2025",
    type: "conference",
    status: "presented",
    keywords: ["SAEV", "Multi-scale optimization", "Battery design", "Vehicle-operation co-design", "Framework development"],
    link: "#"
  }, {
    title: "Phase-Field Modeling of Lithium Dendrite Growth Morphology Depending on Surface Patterning in Li-Metal Batteries",
    authors: ["Yeonghwan Jang", "Jeu Shin", "Yoon Koo Lee"],
    venue: "2025 Spring Academic Conference, The Korean Electrochemical Society",
    year: "2025",
    type: "conference",
    status: "presented",
    keywords: ["Phase-field modeling", "Lithium dendrite", "Surface patterning", "Li-metal battery", "Growth morphology"],
    link: "#"
  }, {
    title: "Development of a Physics-Based Accelerated Degradation Model for Predicting Lithium-Ion Battery Degradation",
    authors: ["Jeu Shin", "Yoon Koo Lee"],
    venue: "2025 Spring Academic Conference, The Korean Electrochemical Society",
    year: "2025",
    type: "conference",
    status: "presented",
    keywords: ["Physics-based model", "Accelerated degradation", "Battery prediction", "Degradation mechanism", "Modeling approach"],
    link: "#"
  }, {
    title: "Development of an Accelerated Simulation Model for Predicting Degradation and Optimizing Performance of Lithium-Ion Batteries",
    authors: ["Jeu Shin", "Yoon Koo Lee"],
    venue: "2024 Fall Academic Conference, CAE and Applied Mechanics Division, The Korean Society of Mechanical Engineers",
    year: "2024",
    type: "conference",
    status: "presented",
    keywords: ["Accelerated simulation", "Degradation prediction", "Performance optimization", "Battery modeling", "Simulation framework"],
    link: "#"
  }, {
    title: "Impact of battery structural geometry on battery performance: A mechanical-electrochemical performance analysis",
    authors: ["Jeu Shin", "Yoon Koo Lee"],
    venue: "2024 Spring Academic Conference, Chungcheong Branch, The Korean Society of Mechanical Engineers",
    year: "2024",
    type: "conference",
    status: "presented",
    keywords: ["Battery geometry", "Structural analysis", "Performance impact", "Mechanical-electrochemical", "Design optimization"],
    link: "#"
  }, {
    title: "Study on the impact of the geometric shape of lithium-ion battery on mechanical and electrochemical performance",
    authors: ["Jeu Shin", "Yoon Koo Lee"],
    venue: "2023 Spring Academic Conference, CAE and Applied Mechanics Division, The Korean Society of Mechanical Engineers",
    year: "2023",
    type: "conference",
    status: "presented",
    keywords: ["Geometric shape", "Battery performance", "Mechanical analysis", "Electrochemical analysis", "Shape optimization"],
    link: "#"
  },
  // Patents
  {
    title: "Accelerated Lithium-Ion Battery Degradation Prediction Method Through Control of Side Reaction Rate, Prediction System Utilizing Said Method, and Computer-Readable Recording Medium",
    authors: ["Jeu Shin", "Yoon Koo Lee"],
    venue: "Korean Patent",
    year: "2026",
    type: "patent",
    status: "registered",
    registrationNumber: "1030429140000",
    applicationNumber: "1020250076896",
    registrationDate: "2026-10-30",
    keywords: ["Degradation prediction", "Side reaction kinetics", "Accelerated simulation", "Physics-based modeling", "Lithium-ion batteries"],
    link: "https://doi.org/10.8080/1020250076896"
  }];
  const categories = [{
    id: 'journal',
    label: 'Journal'
  }, {
    id: 'conference',
    label: 'Conference'
  }, {
    id: 'patent',
    label: 'Patent'
  }];
  const getYearValue = (year: string) => {
    const parsedYear = Number.parseInt(year, 10);
    return Number.isNaN(parsedYear) ? Number.NEGATIVE_INFINITY : parsedYear;
  };
  const filteredPublications = publications
    .map((pub, index) => ({ pub, index }))
    .filter(({ pub }) => pub.type === selectedCategory)
    .sort((a, b) => {
      const yearDifference = getYearValue(b.pub.year) - getYearValue(a.pub.year);
      return yearDifference || a.index - b.index;
    })
    .map(({ pub }) => pub);
  const statsPublications = publications.filter(pub => pub.status !== 'in_preparation');
  const publicationCounts = {
    journal: statsPublications.filter(pub => pub.type === 'journal' && pub.status === 'published').length,
    conference: statsPublications.filter(pub => pub.type === 'conference').length,
    patent: statsPublications.filter(pub => pub.type === 'patent').length
  };
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published':
        return <Badge className="bg-green-100 text-green-800 border-green-200">Published</Badge>;
      case 'under_review':
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Under Review</Badge>;
      case 'accepted':
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Accepted</Badge>;
      case 'pre_presentation':
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Upcoming</Badge>;
      case 'filed':
        return <Badge className="bg-purple-100 text-purple-800 border-purple-200">Filed</Badge>;
      case 'registered':
        return <Badge className="bg-purple-100 text-purple-800 border-purple-200">Registered</Badge>;
      case 'presented':
        return <Badge className="bg-green-100 text-green-800 border-green-200">Presented</Badge>;
      default:
        return <Badge variant="secondary">In Preparation</Badge>;
    }
  };
  return <div className="min-h-screen py-20">
      <div className="container-max section-padding">
        <div className="max-w-6xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Publications</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Journal articles, conference presentations, and patents
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map(category => <Button key={category.id} variant={selectedCategory === category.id ? "default" : "outline"} onClick={() => setSelectedCategory(category.id)} className="px-6 py-2">
                {category.label}
              </Button>)}
            <p className="basis-full text-center text-sm text-muted-foreground">† Equal contribution; * Corresponding author</p>
          </div>

          {/* Publications List */}
          <div className="space-y-8">
            {filteredPublications.map((pub, index) => <Card key={index} className="card-elegant">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2 leading-tight">{pub.title}</CardTitle>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4 shrink-0" />
                        <span>
                          {pub.authors.map((a, i) => {
                            const m = a.match(/^(.*?)([†*]+)?$/);   // 끝의 †/* 분리 (표식은 그대로, sup 안 씀)
                            const name  = (m?.[1] ?? a).trim();
                            const marks = m?.[2] ?? "";
                            const isMe  = name === MY_NAME;

                            return (
                              <React.Fragment key={i}>
                                {i > 0 && ", "}
                                <>
                                  <span className={isMe ? "font-bold underline underline-offset-2" : undefined}>
                                    {name}
                                  </span>
                                  {marks && <span>{marks}</span>} {/* 표식은 일반 텍스트로 그대로 */}
                                </>
                              </React.Fragment>
                            );
                          })}
                        </span>
                      </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{pub.year}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mb-2">
                        <p className="text-sm font-medium text-primary">{pub.venue}</p>
                      </div>
                      {pub.type === 'patent' && (
                        <dl className="mt-3 space-y-1 text-sm">
                          <div className="flex flex-wrap gap-x-3">
                            <dt className="w-28 shrink-0 text-muted-foreground">Registration No.</dt>
                            <dd className="whitespace-nowrap font-mono tabular-nums text-foreground">{pub.registrationNumber}</dd>
                          </div>
                          <div className="flex flex-wrap gap-x-3">
                            <dt className="w-28 shrink-0 text-muted-foreground">Application No.</dt>
                            <dd className="whitespace-nowrap font-mono tabular-nums text-foreground">{pub.applicationNumber}</dd>
                          </div>
                          <div className="flex flex-wrap gap-x-3">
                            <dt className="w-28 shrink-0 text-muted-foreground">Registered</dt>
                            <dd className="text-foreground">{pub.registrationDate}</dd>
                          </div>
                        </dl>
                      )}
                    </div>
                    <div className="ml-auto flex flex-col items-end gap-2">
                      <span className="inline-flex">{getStatusBadge(pub.status)}</span>
                      {pub.link !== "#" && (
                        <Button variant="outline" className="self-end w-fit" onClick={() => window.open(pub.link, '_blank')}>
                          <ExternalLink className="h-4 w-4 mr-2" />
                          View
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="self-end w-fit"
                        aria-expanded={expandedPublications.has(pub.title)}
                        onClick={() => toggleDetails(pub.title)}
                      >
                        Details
                        <ChevronDown className={`ml-2 h-4 w-4 transition-transform ${expandedPublications.has(pub.title) ? 'rotate-180' : ''}`} />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                {expandedPublications.has(pub.title) && (
                  <CardContent className="pt-0">
                    <p className="mb-3 text-sm font-medium text-muted-foreground">Keywords</p>
                    <div className="flex flex-wrap gap-2">
                      {pub.keywords.map((keyword, keyIndex) => <Badge key={keyIndex} variant="secondary" className="text-xs">
                          {keyword}
                        </Badge>)}
                    </div>
                  </CardContent>
                )}
              </Card>)}
          </div>

          {/* Publication Stats */}
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            <Card className="card-elegant text-center">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">{publicationCounts.journal}</div>
                <p className="text-muted-foreground">Journal Papers</p>
              </CardContent>
            </Card>
            <Card className="card-elegant text-center">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">{publicationCounts.conference}</div>
                <p className="text-muted-foreground">Conference Presentations</p>
              </CardContent>
            </Card>
            <Card className="card-elegant text-center">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">{publicationCounts.patent}</div>
                <p className="text-muted-foreground">Patents</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>;
};
export default Publications;

