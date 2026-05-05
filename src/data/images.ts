/**
 * Centralized image abstraction.
 * All visuals come from Unsplash with curated b&w / luxe / fashion themes.
 * Replace this layer to point to a CDN or local assets later.
 */

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const productImages = {
  leatherJacket: [
    u('1551028719-00167b16eac5'),
    u('1520975916090-3105956dac38'),
    u('1551028150-64b9f398f678'),
    u('1604644401890-0bd678c83788'),
  ],
  overshirt: [
    u('1591047139829-d91aecb6caea'),
    u('1602810318383-e386cc2a3ccf'),
    u('1542295669297-4d352b042bca'),
  ],
  sneakers: [
    u('1542291026-7eec264c27ff'),
    u('1600185365926-3a2ce3cdb9eb'),
    u('1525966222134-fcfa99b8ae77'),
  ],
  toteBag: [
    u('1591561954557-26941169b49e'),
    u('1548036328-c9fa89d128fa'),
    u('1584917865442-de89df76afd3'),
  ],
  backpack: [
    u('1553062407-98eeb64c6a62'),
    u('1547949003-9792a18a2601'),
    u('1622560480605-d83c853bc5c3'),
  ],
  cap: [u('1588850561407-ed78c282e89b'), u('1521369909029-2afed882baee')],
  loafer: [
    u('1549298916-b41d501d3772'),
    u('1614252369475-531eba835eb1'),
    u('1582897085656-c636d006a246'),
  ],
  watch: [
    u('1523275335684-37898b6baf30'),
    u('1524805444758-089113d48a6d'),
    u('1547996160-81dfa63595aa'),
  ],
  sunglasses: [u('1572635196237-14b3f281503f'), u('1511499767150-a48a237f0083')],
  bomberJacket: [u('1564859228273-274232fdb516'), u('1591047139829-d91aecb6caea')],
  pants: [u('1473966968600-fa801b869a1a'), u('1542272604-787c3835535d')],
  blackDress: [u('1539109136881-3be0616acf4b'), u('1496747611176-843222e1e57c')],
  signatureBag: [u('1584917865442-de89df76afd3'), u('1591561954557-26941169b49e')],
};

export const heroImages = {
  springCollection: u('1551232864-3f0890e580d9', 1600),
  fashionCampaign: u('1490481651871-ab68de25d43d', 1600),
  splash: u('1492707892479-7bc8d5a4ee93', 1600),
  onboarding1: u('1490481651871-ab68de25d43d', 1600),
  onboarding2: u('1483985988355-763728e1935b', 1600),
  onboarding3: u('1492707892479-7bc8d5a4ee93', 1600),
  limitedDrop: u('1558769132-cb1aea458c5e', 1200),
  vipCard: u('1551836022-d5d88e9218df', 1200),
};

export const categoryImages = {
  sacsFemme: u('1591561954557-26941169b49e'),
  chaussuresFemme: u('1543163521-1bf539c55dd2'),
  vetementsFemme: u('1551803091-e20673f15770'),
  chaussuresHomme: u('1542291026-7eec264c27ff'),
  sacsHomme: u('1547949003-9792a18a2601'),
  vetementsHomme: u('1490481651871-ab68de25d43d'),
  accessoires: u('1523275335684-37898b6baf30'),
  nouveauxModeles: u('1483985988355-763728e1935b'),
};

export const avatars = {
  user1: u('1494790108377-be9c29b29330', 200),
  user2: u('1531427186611-ecfd6d936c79', 200),
  user3: u('1539571696357-5a69c17a67c6', 200),
  user4: u('1517841905240-472988babdf9', 200),
  user5: u('1488426862026-3ee34a7d66df', 200),
  user6: u('1489424731084-a5d8b219a5bb', 200),
  john: u('1500648767791-00dcc994a43e', 200),
};

export const lookImages = {
  sarah: u('1483985988355-763728e1935b'),
  alex: u('1490481651871-ab68de25d43d'),
  joanna: u('1496747611176-843222e1e57c'),
  maria: u('1539109136881-3be0616acf4b'),
  emma: u('1539109136881-3be0616acf4b'),
  community1: u('1492707892479-7bc8d5a4ee93'),
  community2: u('1488161628813-04466f6de828'),
  community3: u('1491528323818-fdd1faba62cc'),
  community4: u('1496747611176-843222e1e57c'),
  community5: u('1517841905240-472988babdf9'),
  community6: u('1485518882345-15568b007407'),
  community7: u('1490481651871-ab68de25d43d'),
  community8: u('1583743089695-4b816a340f82'),
};

export const challengeImages = {
  redBlack: u('1583744946564-b52ac1c389c8'),
  streetwear: u('1490481651871-ab68de25d43d'),
  elegantOffice: u('1507003211169-0a1dd7228f2d'),
};

export const stylistImages = {
  result1: u('1490481651871-ab68de25d43d'),
  result2: u('1507003211169-0a1dd7228f2d'),
  result3: u('1551232864-3f0890e580d9'),
};
