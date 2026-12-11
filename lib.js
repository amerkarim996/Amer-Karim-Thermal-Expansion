// Amer Karim Thermal Expansion - linear, areal and volume expansion, and the apparent expansion of a liquid (no DOM)
(function (root) {
  'use strict';

  // Expansion coefficients per degree celsius, the values the course sheet gives
  var MATERIALS = {
    aluminium: { nameAr: 'ألومنيوم', alpha: 23e-6 },
    copper: { nameAr: 'نحاس', alpha: 17e-6 },
    iron: { nameAr: 'حديد', alpha: 12e-6 },
    steel: { nameAr: 'صلب', alpha: 11e-6 },
    brass: { nameAr: 'نحاس أصفر', alpha: 19e-6 },
    glass: { nameAr: 'زجاج', alpha: 9e-6 },
    lead: { nameAr: 'رصاص', alpha: 29e-6 },
    zinc: { nameAr: 'زنك', alpha: 26e-6 }
  };

  function pos(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    if (n <= 0) throw new Error('القيمة ' + name + ' لازم تكون أكبر من صفر');
    return n;
  }
  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function material(key) {
    var k = String(key == null ? '' : key).trim().toLowerCase();
    if (!MATERIALS[k]) throw new Error('المادة ' + key + ' مش في الجدول');
    return Object.assign({}, MATERIALS[k], { key: k });
  }

  // delta L = L0 alpha delta T
  function linearChange(length0, alphaPerDegree, deltaT) {
    return pos(length0, 'الطول الابتدائي') * real(alphaPerDegree, 'معامل التمدد') * real(deltaT, 'التغير في الحرارة');
  }
  function linearChangeOf(key, length0, deltaT) {
    return linearChange(length0, material(key).alpha, deltaT);
  }
  function newLength(length0, alphaPerDegree, deltaT) {
    return pos(length0, 'الطول الابتدائي') + linearChange(length0, alphaPerDegree, deltaT);
  }

  // The area and volume coefficients are twice and three times the linear one
  function arealChange(area0, alphaPerDegree, deltaT) {
    return pos(area0, 'المساحة الابتدائية') * 2 * real(alphaPerDegree, 'معامل التمدد') * real(deltaT, 'التغير في الحرارة');
  }
  function volumeChange(volume0, alphaPerDegree, deltaT) {
    return pos(volume0, 'الحجم الابتدائي') * 3 * real(alphaPerDegree, 'معامل التمدد') * real(deltaT, 'التغير في الحرارة');
  }

  // A liquid in a vessel appears to expand by the difference of the two coefficients
  function apparentExpansion(volume0, liquidGamma, vesselGamma, deltaT) {
    var v = pos(volume0, 'الحجم الابتدائي');
    var liquid = real(liquidGamma, 'معامل تمدد السائل');
    var vessel = real(vesselGamma, 'معامل تمدد الوعاء');
    var apparent = v * (liquid - vessel) * real(deltaT, 'التغير في الحرارة');
    return { apparent: apparent, real: v * liquid * real(deltaT, 'التغير في الحرارة'), vessel: v * vessel * real(deltaT, 'التغير في الحرارة') };
  }

  // A bimetallic strip bends towards the metal with the smaller coefficient
  function bimetallicBendsTowards(a, b) {
    var x = material(a), y = material(b);
    if (x.key === y.key) throw new Error('لازم معدنين مختلفين');
    var smaller = x.alpha < y.alpha ? x : y;
    var larger = x.alpha < y.alpha ? y : x;
    return { towards: smaller.key, nameAr: smaller.nameAr, because: 'لأن معامل تمدده أصغر، فبيتمدد أقل وينحني ناحيته', larger: larger.key };
  }

  // What temperature change a wanted extension needs
  function deltaTForChange(length0, alphaPerDegree, wantedChange) {
    var a = real(alphaPerDegree, 'معامل التمدد');
    if (a === 0) throw new Error('معامل التمدد صفر، فمفيش تمدد');
    return real(wantedChange, 'التمدد المطلوب') / (pos(length0, 'الطول الابتدائي') * a);
  }

  function list() {
    return Object.keys(MATERIALS).map(function (k) {
      return { key: k, nameAr: MATERIALS[k].nameAr, alpha: MATERIALS[k].alpha };
    });
  }

  var api = {
    MATERIALS: MATERIALS,
    material: material,
    list: list,
    linearChange: linearChange,
    linearChangeOf: linearChangeOf,
    newLength: newLength,
    arealChange: arealChange,
    volumeChange: volumeChange,
    apparentExpansion: apparentExpansion,
    bimetallicBendsTowards: bimetallicBendsTowards,
    deltaTForChange: deltaTForChange
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Thermal = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);