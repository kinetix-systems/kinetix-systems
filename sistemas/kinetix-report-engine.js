(function (global) {
  'use strict';

  var CRC_TABLE = (function () {
    var t = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) {
        c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      }
      t[n] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    var crc = 0xffffffff;
    for (var i = 0; i < bytes.length; i++) {
      crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function xmlEscape(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function colLetters(idx) {
    var s = '';
    var n = idx + 1;
    while (n > 0) {
      var m = (n - 1) % 26;
      s = String.fromCharCode(65 + m) + s;
      n = Math.floor((n - 1) / 26);
    }
    return s;
  }

  function sanitizeSheetName(name, fallback) {
    var clean = String(name || fallback || 'Hoja')
      .replace(/[\\/?*\[\]:]/g, ' ')
      .trim();
    if (!clean) clean = fallback || 'Hoja';
    return clean.slice(0, 31);
  }

  function buildZip(entries) {
    var encoder = new TextEncoder();
    var now = new Date();
    var dosTime = ((now.getHours() & 31) << 11) | ((now.getMinutes() & 63) << 5) | ((now.getSeconds() >> 1) & 31);
    var dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 127) << 9) | (((now.getMonth() + 1) & 15) << 5) | (now.getDate() & 31);

    var localParts = [];
    var centralParts = [];
    var offset = 0;

    for (var i = 0; i < entries.length; i++) {
      var nameBytes = encoder.encode(entries[i].name);
      var dataBytes = typeof entries[i].content === 'string' ? encoder.encode(entries[i].content) : entries[i].content;
      var crc = crc32(dataBytes);

      var lfh = new Uint8Array(30 + nameBytes.length);
      var lv = new DataView(lfh.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true); // UTF-8
      lv.setUint16(8, 0, true); // STORE
      lv.setUint16(10, dosTime, true);
      lv.setUint16(12, dosDate, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, dataBytes.length, true);
      lv.setUint32(22, dataBytes.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      lfh.set(nameBytes, 30);

      localParts.push(lfh, dataBytes);

      var cdh = new Uint8Array(46 + nameBytes.length);
      var cv = new DataView(cdh.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, dosTime, true);
      cv.setUint16(14, dosDate, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, dataBytes.length, true);
      cv.setUint32(24, dataBytes.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      cdh.set(nameBytes, 46);

      centralParts.push(cdh);
      offset += lfh.length + dataBytes.length;
    }

    var cdSize = 0;
    for (var j = 0; j < centralParts.length; j++) cdSize += centralParts[j].length;

    var eocd = new Uint8Array(22);
    var ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    var totalLen = offset + cdSize + eocd.length;
    var out = new Uint8Array(totalLen);
    var pos = 0;
    for (var a = 0; a < localParts.length; a++) {
      out.set(localParts[a], pos);
      pos += localParts[a].length;
    }
    for (var b = 0; b < centralParts.length; b++) {
      out.set(centralParts[b], pos);
      pos += centralParts[b].length;
    }
    out.set(eocd, pos);
    return out;
  }

  function buildSheetXml(sheet) {
    var rows = sheet.rows || [];
    var colWidths = {};
    var maxCols = 0;

    for (var r = 0; r < rows.length; r++) {
      var row = rows[r] || [];
      if (row.length > maxCols) maxCols = row.length;
      for (var c = 0; c < row.length; c++) {
        var cell = row[c];
        var val = (cell && typeof cell === 'object' && 'v' in cell) ? cell.v : cell;
        var text = val == null ? '' : String(val);
        var len = text.length + 4;
        if (cell && typeof cell === 'object' && cell.s === 2) len = Math.max(len, 14);
        if (!colWidths[c] || len > colWidths[c]) colWidths[c] = len;
      }
    }

    var explicitCols = sheet.cols || [];
    var colsXml = '<cols>';
    for (var ci = 0; ci < Math.max(maxCols, explicitCols.length); ci++) {
      var w = explicitCols[ci] || Math.min(50, Math.max(12, colWidths[ci] || 14));
      colsXml += '<col min="' + (ci + 1) + '" max="' + (ci + 1) + '" width="' + w + '" customWidth="1"/>';
    }
    colsXml += '</cols>';

    var rowsXml = '';
    for (var ri = 0; ri < rows.length; ri++) {
      var rData = rows[ri] || [];
      var rNum = ri + 1;
      rowsXml += '<row r="' + rNum + '">';
      for (var cj = 0; cj < rData.length; cj++) {
        var raw = rData[cj];
        var styleId = 0;
        var v = raw;
        if (raw && typeof raw === 'object' && ('v' in raw)) {
          v = raw.v;
          if (typeof raw.s === 'number') styleId = raw.s;
          else if (raw.t === 'currency') styleId = raw.bold ? 5 : 2;
          else if (raw.t === 'percent') styleId = 3;
          else if (raw.bold) styleId = 4;
        }
        var ref = colLetters(cj) + rNum;
        if (typeof v === 'number' && isFinite(v)) {
          rowsXml += '<c r="' + ref + '" s="' + styleId + '"><v>' + v + '</v></c>';
        } else {
          rowsXml += '<c r="' + ref + '" t="inlineStr" s="' + styleId + '"><is><t>' + xmlEscape(v == null ? '' : String(v)) + '</t></is></c>';
        }
      }
      rowsXml += '</row>';
    }

    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<sheetViews><sheetView workbookViewId="0"/></sheetViews>' +
      '<sheetFormatPr defaultRowHeight="20"/>' +
      (maxCols > 0 ? colsXml : '') +
      '<sheetData>' + rowsXml + '</sheetData>' +
      '</worksheet>';
  }

  function buildXlsxBytes(sheets) {
    var list = (sheets || []).length ? sheets : [{ name: 'Reporte', rows: [['Sin datos']] }];
    var usedNames = {};
    var cleanSheets = list.map(function (sh, idx) {
      var base = sanitizeSheetName(sh.name, 'Hoja' + (idx + 1));
      var name = base;
      var k = 2;
      while (usedNames[name]) {
        var suffix = ' ' + k;
        name = base.slice(0, 31 - suffix.length) + suffix;
        k++;
      }
      usedNames[name] = true;
      return { name: name, cols: sh.cols, rows: sh.rows };
    });

    var contentTypes = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
      '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>';

    var wbSheets = '';
    var wbRels = '';
    var entries = [];

    for (var i = 0; i < cleanSheets.length; i++) {
      var id = i + 1;
      contentTypes += '<Override PartName="/xl/worksheets/sheet' + id + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>';
      wbSheets += '<sheet name="' + xmlEscape(cleanSheets[i].name) + '" sheetId="' + id + '" r:id="rId' + id + '"/>';
      wbRels += '<Relationship Id="rId' + id + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + id + '.xml"/>';
      entries.push({ name: 'xl/worksheets/sheet' + id + '.xml', content: buildSheetXml(cleanSheets[i]) });
    }
    contentTypes += '</Types>';
    wbRels += '<Relationship Id="rId' + (cleanSheets.length + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>';

    var stylesXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<numFmts count="2">' +
      '<numFmt numFmtId="164" formatCode="&quot;$&quot;#,##0.00"/>' +
      '<numFmt numFmtId="165" formatCode="0.0%"/>' +
      '</numFmts>' +
      '<fonts count="4">' +
      '<font><sz val="11"/><color rgb="FF0F172A"/><name val="Calibri"/></font>' +
      '<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>' +
      '<font><b/><sz val="11"/><color rgb="FF064E3B"/><name val="Calibri"/></font>' +
      '<font><b/><sz val="13"/><color rgb="FF064E3B"/><name val="Calibri"/></font>' +
      '</fonts>' +
      '<fills count="4">' +
      '<fill><patternFill patternType="none"/></fill>' +
      '<fill><patternFill patternType="gray125"/></fill>' +
      '<fill><patternFill patternType="solid"><fgColor rgb="FF065F46"/></patternFill></fill>' +
      '<fill><patternFill patternType="solid"><fgColor rgb="FFECFDF5"/></patternFill></fill>' +
      '</fills>' +
      '<borders count="2">' +
      '<border><left/><right/><top/><bottom/><diagonal/></border>' +
      '<border><left style="thin"><color rgb="FFCBD5E1"/></left><right style="thin"><color rgb="FFCBD5E1"/></right><top style="thin"><color rgb="FFCBD5E1"/></top><bottom style="thin"><color rgb="FFCBD5E1"/></bottom><diagonal/></border>' +
      '</borders>' +
      '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
      '<cellXfs count="7">' +
      '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" applyBorder="1"/>' +
      '<xf numFmtId="0" fontId="1" fillId="2" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center"/></xf>' +
      '<xf numFmtId="164" fontId="0" fillId="0" borderId="1" applyNumberFormat="1" applyBorder="1"/>' +
      '<xf numFmtId="165" fontId="0" fillId="0" borderId="1" applyNumberFormat="1" applyBorder="1"/>' +
      '<xf numFmtId="0" fontId="2" fillId="3" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/>' +
      '<xf numFmtId="164" fontId="2" fillId="3" borderId="1" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/>' +
      '<xf numFmtId="0" fontId="3" fillId="0" borderId="0" applyFont="1"/>' +
      '</cellXfs>' +
      '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>' +
      '</styleSheet>';

    var workbookXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
      '<sheets>' + wbSheets + '</sheets>' +
      '</workbook>';

    var workbookRelsXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      wbRels +
      '</Relationships>';

    var rootRelsXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
      '</Relationships>';

    entries.unshift(
      { name: '[Content_Types].xml', content: contentTypes },
      { name: '_rels/.rels', content: rootRelsXml },
      { name: 'xl/workbook.xml', content: workbookXml },
      { name: 'xl/_rels/workbook.xml.rels', content: workbookRelsXml },
      { name: 'xl/styles.xml', content: stylesXml }
    );

    return buildZip(entries);
  }

  function buildXlsxBlob(sheets) {
    var bytes = buildXlsxBytes(sheets);
    return new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }

  function downloadXlsx(filename, sheets) {
    var safeName = String(filename || 'Reporte_Kinetix.xlsx').replace(/\.csv$/i, '.xlsx');
    if (!/\.xlsx$/i.test(safeName)) safeName += '.xlsx';
    var blob = buildXlsxBlob(sheets);
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = safeName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    return true;
  }

  function rowsToSheet(name, headers, dataRows, currencyCols, titleBanner) {
    var rows = [];
    if (titleBanner) {
      rows.push([{ v: titleBanner, s: 6 }]);
      rows.push([]);
    }
    if (headers && headers.length) {
      rows.push(headers.map(function (h) { return { v: h, s: 1 }; }));
    }
    var currSet = {};
    (currencyCols || []).forEach(function (idx) { currSet[idx] = true; });
    (dataRows || []).forEach(function (r) {
      rows.push(r.map(function (val, idx) {
        if (val && typeof val === 'object' && 'v' in val) return val;
        if (currSet[idx] && typeof val === 'number') return { v: val, s: 2 };
        return val;
      }));
    });
    return { name: name, rows: rows };
  }

  function localISO(d) {
    var dt = d || new Date();
    return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
  }

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtMoney(n, sym) {
    var v = Number(n || 0);
    var sign = v < 0 ? '-' : '';
    return sign + (sym || '$') + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function computePnL(data) {
    var incomes = data.incomes || [];
    var expenses = data.expenses || [];
    var totalIncome = 0;
    var totalCost = 0;
    var byMethod = {};
    for (var i = 0; i < incomes.length; i++) {
      var inc = incomes[i];
      var amt = Number(inc.total || 0);
      totalIncome += amt;
      totalCost += Number(inc.cost || 0);
      var m = inc.method || 'Otros';
      byMethod[m] = (byMethod[m] || 0) + amt;
    }
    var totalExpense = 0;
    var byCategory = {};
    for (var j = 0; j < expenses.length; j++) {
      var exp = expenses[j];
      var eAmt = Number(exp.total || 0);
      totalExpense += eAmt;
      var cat = exp.category || 'Gasto Operativo';
      byCategory[cat] = (byCategory[cat] || 0) + eAmt;
    }
    var grossProfit = totalIncome - totalCost;
    var grossMargin = totalIncome > 0 ? (grossProfit / totalIncome) : 0;
    var netProfit = grossProfit - totalExpense;
    var netMargin = totalIncome > 0 ? (netProfit / totalIncome) : 0;
    return {
      incomes: incomes,
      expenses: expenses,
      totalIncome: totalIncome,
      totalCost: totalCost,
      grossProfit: grossProfit,
      grossMargin: grossMargin,
      totalExpense: totalExpense,
      netProfit: netProfit,
      netMargin: netMargin,
      byMethod: byMethod,
      byCategory: byCategory,
      extraRows: data.extraRows || [],
      extraSheets: data.extraSheets || []
    };
  }

  function buildReportSheets(config, fromISO, toISO, pnl) {
    var biz = config.businessName || 'Kinetix.ops';
    var title = config.title || 'Estado de Resultados Ejecutivo';
    var periodLabel = (fromISO || 'Inicio') + ' al ' + (toISO || 'Actual');

    var pnlRows = [
      [{ v: title + ' — ' + biz, s: 6 }],
      [{ v: 'Período analizado: ' + periodLabel, s: 0 }, { v: 'Generado: ' + new Date().toLocaleString(), s: 0 }],
      [],
      [{ v: 'Concepto Contable', s: 1 }, { v: 'Monto', s: 1 }, { v: '% / Ingresos', s: 1 }],
      ['(+) Ingresos Totales por Ventas y Cobros', { v: pnl.totalIncome, s: 2 }, { v: 1, s: 3 }]
    ];

    Object.keys(pnl.byMethod).forEach(function (m) {
      var v = pnl.byMethod[m];
      pnlRows.push(['    · ' + m, { v: v, s: 2 }, { v: pnl.totalIncome > 0 ? v / pnl.totalIncome : 0, s: 3 }]);
    });

    pnlRows.push(['(-) Costo Directo de Ventas / Comisiones', { v: pnl.totalCost, s: 2 }, { v: pnl.totalIncome > 0 ? pnl.totalCost / pnl.totalIncome : 0, s: 3 }]);
    pnlRows.push([{ v: '(=) Utilidad Bruta', s: 4 }, { v: pnl.grossProfit, s: 5 }, { v: pnl.grossMargin, s: 3 }]);
    pnlRows.push(['(-) Gastos Operativos / Egresos', { v: pnl.totalExpense, s: 2 }, { v: pnl.totalIncome > 0 ? pnl.totalExpense / pnl.totalIncome : 0, s: 3 }]);

    Object.keys(pnl.byCategory).forEach(function (cat) {
      var v = pnl.byCategory[cat];
      pnlRows.push(['    · ' + cat, { v: v, s: 2 }, { v: pnl.totalIncome > 0 ? v / pnl.totalIncome : 0, s: 3 }]);
    });

    pnlRows.push([{ v: '(=) UTILIDAD NETA DEL PERÍODO', s: 4 }, { v: pnl.netProfit, s: 5 }, { v: pnl.netMargin, s: 3 }]);

    if (pnl.extraRows.length) {
      pnlRows.push([]);
      pnlRows.push([{ v: 'Indicadores Complementarios', s: 1 }, { v: 'Valor', s: 1 }, { v: 'Detalle', s: 1 }]);
      pnl.extraRows.forEach(function (er) {
        pnlRows.push([er.label, typeof er.value === 'number' ? { v: er.value, s: 2 } : String(er.value || ''), er.note || '']);
      });
    }

    var salesRows = [
      [{ v: 'Detalle de Ventas e Ingresos — ' + periodLabel, s: 6 }],
      [],
      [{ v: 'Fecha', s: 1 }, { v: 'Ref / Folio', s: 1 }, { v: 'Cliente', s: 1 }, { v: 'Productos / Concepto', s: 1 }, { v: 'Método', s: 1 }, { v: 'Costo', s: 1 }, { v: 'Total', s: 1 }]
    ];
    pnl.incomes.forEach(function (inc) {
      salesRows.push([
        inc.date || '',
        inc.ref || '',
        inc.client || 'Particular',
        inc.itemsText || inc.concept || '',
        inc.method || 'Efectivo',
        { v: Number(inc.cost || 0), s: 2 },
        { v: Number(inc.total || 0), s: 2 }
      ]);
    });
    salesRows.push([{ v: 'TOTAL PERÍODO', s: 4 }, '', '', { v: pnl.incomes.length + ' movimientos', s: 4 }, '', { v: pnl.totalCost, s: 5 }, { v: pnl.totalIncome, s: 5 }]);

    var expRows = [
      [{ v: 'Gastos y Egresos — ' + periodLabel, s: 6 }],
      [],
      [{ v: 'Fecha', s: 1 }, { v: 'Ref', s: 1 }, { v: 'Categoría', s: 1 }, { v: 'Concepto', s: 1 }, { v: 'Método', s: 1 }, { v: 'Monto', s: 1 }]
    ];
    pnl.expenses.forEach(function (exp) {
      expRows.push([
        exp.date || '',
        exp.ref || '',
        exp.category || 'Operativo',
        exp.concept || '',
        exp.method || 'Efectivo',
        { v: Number(exp.total || 0), s: 2 }
      ]);
    });
    expRows.push([{ v: 'TOTAL GASTOS', s: 4 }, '', '', { v: pnl.expenses.length + ' registros', s: 4 }, '', { v: pnl.totalExpense, s: 5 }]);

    var sheets = [
      { name: 'Estado de Resultados', cols: [42, 18, 16], rows: pnlRows },
      { name: 'Detalle de Ventas', cols: [16, 15, 24, 42, 16, 14, 15], rows: salesRows },
      { name: 'Gastos y Egresos', cols: [16, 15, 22, 38, 16, 15], rows: expRows }
    ];
    for (var k = 0; k < pnl.extraSheets.length; k++) sheets.push(pnl.extraSheets[k]);
    return sheets;
  }

  function openExecutiveReportModal(config) {
    var existing = document.getElementById('kinetix-exec-report-modal');
    if (existing) existing.remove();

    var today = localISO(new Date());
    var monthStart = today.slice(0, 7) + '-01';
    var state = {
      from: config.defaultFrom != null ? config.defaultFrom : monthStart,
      to: config.defaultTo != null ? config.defaultTo : today
    };

    var overlay = document.createElement('div');
    overlay.id = 'kinetix-exec-report-modal';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(2,6,23,0.78);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,-apple-system,sans-serif;';

    var card = document.createElement('div');
    card.style.cssText = 'background:#ffffff;color:#0f172a;width:100%;max-width:980px;max-height:92vh;border-radius:18px;box-shadow:0 24px 60px rgba(0,0,0,0.45);display:flex;flex-direction:column;overflow:hidden;border:1px solid #cbd5e1;';
    overlay.appendChild(card);
    document.body.appendChild(overlay);

    function close() {
      overlay.remove();
    }

    function render() {
      var rawData = config.getData(state.from, state.to) || {};
      var pnl = computePnL(rawData);
      var sym = config.currencySymbol || '$';
      var methodEntries = Object.keys(pnl.byMethod);
      var catEntries = Object.keys(pnl.byCategory);

      var salesHtml = pnl.incomes.slice(0, 500).map(function (inc) {
        return '<tr style="border-bottom:1px solid #e2e8f0;">' +
          '<td style="padding:7px 8px;white-space:nowrap;font-size:12px;color:#475569;">' + escHtml(inc.date || '') + '</td>' +
          '<td style="padding:7px 8px;font-family:monospace;font-size:12px;font-weight:700;">' + escHtml(inc.ref || '-') + '</td>' +
          '<td style="padding:7px 8px;font-size:12px;">' + escHtml(inc.client || 'Particular') + '</td>' +
          '<td style="padding:7px 8px;font-size:12px;color:#334155;">' + escHtml(inc.itemsText || inc.concept || '-') + '</td>' +
          '<td style="padding:7px 8px;font-size:11px;color:#475569;">' + escHtml(inc.method || '') + '</td>' +
          '<td style="padding:7px 8px;text-align:right;font-weight:700;font-size:12px;color:#065f46;">' + escHtml(fmtMoney(inc.total, sym)) + '</td>' +
          '</tr>';
      }).join('');

      var expHtml = pnl.expenses.slice(0, 500).map(function (exp) {
        return '<tr style="border-bottom:1px solid #e2e8f0;">' +
          '<td style="padding:7px 8px;white-space:nowrap;font-size:12px;color:#475569;">' + escHtml(exp.date || '') + '</td>' +
          '<td style="padding:7px 8px;font-size:12px;font-weight:600;">' + escHtml(exp.category || 'Operativo') + '</td>' +
          '<td style="padding:7px 8px;font-size:12px;color:#334155;">' + escHtml(exp.concept || '-') + '</td>' +
          '<td style="padding:7px 8px;font-size:11px;color:#475569;">' + escHtml(exp.method || '') + '</td>' +
          '<td style="padding:7px 8px;text-align:right;font-weight:700;font-size:12px;color:#991b1b;">-' + escHtml(fmtMoney(exp.total, sym)) + '</td>' +
          '</tr>';
      }).join('');

      card.innerHTML =
        '<div style="flex-shrink:0;padding:16px 20px;background:#064e3b;color:#ffffff;display:flex;align-items:center;justify-content:space-between;gap:12px;">' +
          '<div>' +
            '<div style="font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#a7f3d0;font-weight:700;">Vista Previa Ejecutiva · ' + escHtml(config.businessName || 'Kinetix.ops') + '</div>' +
            '<h3 style="margin:2px 0 0;font-size:18px;font-weight:800;color:#ffffff;">' + escHtml(config.title || 'Estado de Resultados Completo') + '</h3>' +
          '</div>' +
          '<button id="ktx-rep-close" style="background:rgba(255,255,255,0.16);border:none;color:#ffffff;width:34px;height:34px;border-radius:10px;font-size:20px;cursor:pointer;font-weight:700;">×</button>' +
        '</div>' +
        '<div style="flex-shrink:0;padding:12px 20px;background:#f8fafc;border-bottom:1px solid #e2e8f0;display:flex;flex-wrap:wrap;align-items:center;gap:8px;justify-content:space-between;">' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">' +
            '<button data-preset="today" style="padding:6px 10px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;font-size:12px;font-weight:700;cursor:pointer;color:#0f172a;">Hoy</button>' +
            '<button data-preset="yesterday" style="padding:6px 10px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;font-size:12px;font-weight:700;cursor:pointer;color:#0f172a;">Ayer</button>' +
            '<button data-preset="7d" style="padding:6px 10px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;font-size:12px;font-weight:700;cursor:pointer;color:#0f172a;">7 días</button>' +
            '<button data-preset="month" style="padding:6px 10px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;font-size:12px;font-weight:700;cursor:pointer;color:#0f172a;">Este mes</button>' +
            '<button data-preset="all" style="padding:6px 10px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;font-size:12px;font-weight:700;cursor:pointer;color:#0f172a;">Todo</button>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">' +
            '<label style="font-size:12px;font-weight:700;color:#475569;">Desde <input id="ktx-rep-from" type="date" value="' + escHtml(state.from) + '" style="margin-left:4px;padding:5px 8px;border:1px solid #cbd5e1;border-radius:8px;font-size:12px;color:#0f172a;background:#fff;"></label>' +
            '<label style="font-size:12px;font-weight:700;color:#475569;">Hasta <input id="ktx-rep-to" type="date" value="' + escHtml(state.to) + '" style="margin-left:4px;padding:5px 8px;border:1px solid #cbd5e1;border-radius:8px;font-size:12px;color:#0f172a;background:#fff;"></label>' +
          '</div>' +
        '</div>' +
        '<div id="ktx-rep-scroll" style="padding:18px 20px;overflow-y:scroll;flex:1 1 auto;min-height:0;display:block;scrollbar-width:auto;">' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px;margin-bottom:16px;">' +
            '<div style="padding:12px 14px;border-radius:12px;background:#ecfdf5;border:1px solid #a7f3d0;">' +
              '<div style="font-size:11px;font-weight:700;color:#065f46;text-transform:uppercase;">Ingresos Totales</div>' +
              '<div style="font-size:20px;font-weight:900;color:#064e3b;margin-top:2px;">' + escHtml(fmtMoney(pnl.totalIncome, sym)) + '</div>' +
              '<div style="font-size:11px;color:#047857;">' + pnl.incomes.length + ' ventas/ingresos</div>' +
            '</div>' +
            '<div style="padding:12px 14px;border-radius:12px;background:#f8fafc;border:1px solid #cbd5e1;">' +
              '<div style="font-size:11px;font-weight:700;color:#475569;text-transform:uppercase;">Costos / Comisiones</div>' +
              '<div style="font-size:20px;font-weight:900;color:#0f172a;margin-top:2px;">' + escHtml(fmtMoney(pnl.totalCost, sym)) + '</div>' +
              '<div style="font-size:11px;color:#64748b;">Margen bruto ' + (pnl.grossMargin * 100).toFixed(1) + '%</div>' +
            '</div>' +
            '<div style="padding:12px 14px;border-radius:12px;background:#fef2f2;border:1px solid #fecaca;">' +
              '<div style="font-size:11px;font-weight:700;color:#991b1b;text-transform:uppercase;">Gastos Operativos</div>' +
              '<div style="font-size:20px;font-weight:900;color:#7f1d1d;margin-top:2px;">' + escHtml(fmtMoney(pnl.totalExpense, sym)) + '</div>' +
              '<div style="font-size:11px;color:#b91c1c;">' + pnl.expenses.length + ' egresos</div>' +
            '</div>' +
            '<div style="padding:12px 14px;border-radius:12px;background:' + (pnl.netProfit >= 0 ? '#064e3b' : '#7f1d1d') + ';color:#ffffff;">' +
              '<div style="font-size:11px;font-weight:700;color:#a7f3d0;text-transform:uppercase;">Utilidad Neta</div>' +
              '<div style="font-size:20px;font-weight:900;margin-top:2px;color:#ffffff;">' + escHtml(fmtMoney(pnl.netProfit, sym)) + '</div>' +
              '<div style="font-size:11px;color:#d1fae5;">Margen neto ' + (pnl.netMargin * 100).toFixed(1) + '%</div>' +
            '</div>' +
          '</div>' +

          '<div style="border:1px solid #cbd5e1;border-radius:12px;overflow:visible;margin-bottom:16px;">' +
            '<div style="padding:10px 14px;background:#f1f5f9;font-size:13px;font-weight:800;color:#0f172a;border-bottom:1px solid #cbd5e1;border-radius:12px 12px 0 0;">Estado de Resultados Compacto</div>' +
            '<table style="width:100%;border-collapse:collapse;font-size:13px;">' +
              '<tbody>' +
                '<tr style="border-bottom:1px solid #e2e8f0;"><td style="padding:8px 14px;font-weight:700;">(+) Ingresos Totales del Período</td><td style="padding:8px 14px;text-align:right;font-weight:800;color:#065f46;">' + escHtml(fmtMoney(pnl.totalIncome, sym)) + '</td></tr>' +
                methodEntries.map(function (m) {
                  return '<tr style="border-bottom:1px solid #f1f5f9;background:#fafafa;"><td style="padding:6px 14px 6px 28px;color:#475569;font-size:12px;">· ' + escHtml(m) + '</td><td style="padding:6px 14px;text-align:right;color:#475569;font-size:12px;">' + escHtml(fmtMoney(pnl.byMethod[m], sym)) + '</td></tr>';
                }).join('') +
                '<tr style="border-bottom:1px solid #e2e8f0;"><td style="padding:8px 14px;">(-) Costo Directo de Ventas / Comisiones</td><td style="padding:8px 14px;text-align:right;font-weight:700;">' + escHtml(fmtMoney(pnl.totalCost, sym)) + '</td></tr>' +
                '<tr style="border-bottom:1px solid #e2e8f0;background:#f8fafc;"><td style="padding:8px 14px;font-weight:800;">(=) Utilidad Bruta (' + (pnl.grossMargin * 100).toFixed(1) + '%)</td><td style="padding:8px 14px;text-align:right;font-weight:800;">' + escHtml(fmtMoney(pnl.grossProfit, sym)) + '</td></tr>' +
                '<tr style="border-bottom:1px solid #e2e8f0;"><td style="padding:8px 14px;">(-) Gastos Operativos</td><td style="padding:8px 14px;text-align:right;font-weight:700;color:#991b1b;">-' + escHtml(fmtMoney(pnl.totalExpense, sym)) + '</td></tr>' +
                catEntries.map(function (c) {
                  return '<tr style="border-bottom:1px solid #f1f5f9;background:#fafafa;"><td style="padding:6px 14px 6px 28px;color:#475569;font-size:12px;">· ' + escHtml(c) + '</td><td style="padding:6px 14px;text-align:right;color:#991b1b;font-size:12px;">-' + escHtml(fmtMoney(pnl.byCategory[c], sym)) + '</td></tr>';
                }).join('') +
                '<tr style="background:#ecfdf5;"><td style="padding:10px 14px;font-weight:900;color:#064e3b;">(=) UTILIDAD NETA DEL PERÍODO</td><td style="padding:10px 14px;text-align:right;font-weight:900;font-size:15px;color:' + (pnl.netProfit >= 0 ? '#064e3b' : '#991b1b') + ';">' + escHtml(fmtMoney(pnl.netProfit, sym)) + '</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +

          '<div style="border:1px solid #cbd5e1;border-radius:12px;overflow:visible;margin-bottom:16px;">' +
            '<div style="padding:10px 14px;background:#f1f5f9;font-size:13px;font-weight:800;color:#0f172a;border-bottom:1px solid #cbd5e1;border-radius:12px 12px 0 0;">Detalle de Ventas e Ingresos (' + pnl.incomes.length + ')</div>' +
            '<div style="overflow-x:auto;">' +
              '<table style="width:100%;border-collapse:collapse;">' +
                '<thead><tr style="background:#f8fafc;border-bottom:1px solid #cbd5e1;text-align:left;font-size:11px;color:#475569;text-transform:uppercase;"><th style="padding:7px 8px;">Fecha</th><th style="padding:7px 8px;">Folio</th><th style="padding:7px 8px;">Cliente</th><th style="padding:7px 8px;">Productos / Concepto</th><th style="padding:7px 8px;">Método</th><th style="padding:7px 8px;text-align:right;">Total</th></tr></thead>' +
                '<tbody>' + (salesHtml || '<tr><td colspan="6" style="padding:14px;text-align:center;color:#64748b;font-size:12px;">Sin ventas registradas en este rango.</td></tr>') + '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>' +

          '<div style="border:1px solid #cbd5e1;border-radius:12px;overflow:visible;margin-bottom:4px;">' +
            '<div style="padding:10px 14px;background:#f1f5f9;font-size:13px;font-weight:800;color:#0f172a;border-bottom:1px solid #cbd5e1;border-radius:12px 12px 0 0;">Detalle de Gastos y Egresos (' + pnl.expenses.length + ')</div>' +
            '<div style="overflow-x:auto;">' +
              '<table style="width:100%;border-collapse:collapse;">' +
                '<thead><tr style="background:#f8fafc;border-bottom:1px solid #cbd5e1;text-align:left;font-size:11px;color:#475569;text-transform:uppercase;"><th style="padding:7px 8px;">Fecha</th><th style="padding:7px 8px;">Categoría</th><th style="padding:7px 8px;">Concepto</th><th style="padding:7px 8px;">Método</th><th style="padding:7px 8px;text-align:right;">Monto</th></tr></thead>' +
                '<tbody>' + (expHtml || '<tr><td colspan="5" style="padding:14px;text-align:center;color:#64748b;font-size:12px;">Sin gastos registrados en este rango.</td></tr>') + '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div style="flex-shrink:0;padding:12px 20px;background:#f8fafc;border-top:1px solid #e2e8f0;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:10px;">' +
          '<button id="ktx-rep-print" style="padding:9px 14px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font-size:13px;font-weight:700;cursor:pointer;">🖨️ Imprimir / Guardar PDF</button>' +
          '<button id="ktx-rep-xlsx" style="padding:9px 16px;border-radius:10px;border:none;background:#059669;color:#fff;font-size:13px;font-weight:800;cursor:pointer;">📥 Descargar Excel (.xlsx) Listo</button>' +
        '</div>';

      card.querySelector('#ktx-rep-close').onclick = close;
      card.querySelector('#ktx-rep-from').onchange = function (e) { state.from = e.target.value; render(); };
      card.querySelector('#ktx-rep-to').onchange = function (e) { state.to = e.target.value; render(); };
      var pBtns = card.querySelectorAll('[data-preset]');
      for (var p = 0; p < pBtns.length; p++) {
        pBtns[p].onclick = function (e) {
          var k = e.currentTarget.getAttribute('data-preset');
          var now = new Date();
          if (k === 'today') {
            state.from = localISO(now);
            state.to = localISO(now);
          } else if (k === 'yesterday') {
            var y = new Date(now.getTime() - 86400000);
            state.from = localISO(y);
            state.to = localISO(y);
          } else if (k === '7d') {
            var w = new Date(now.getTime() - 6 * 86400000);
            state.from = localISO(w);
            state.to = localISO(now);
          } else if (k === 'month') {
            state.from = localISO(now).slice(0, 7) + '-01';
            state.to = localISO(now);
          } else {
            state.from = '';
            state.to = '';
          }
          render();
        };
      }

      card.querySelector('#ktx-rep-xlsx').onclick = function () {
        var sheets = buildReportSheets(config, state.from, state.to, pnl);
        var slug = (config.filePrefix || 'Estado_Resultados_Kinetix') + '_' + (state.from || 'Inicio') + '_' + (state.to || 'Actual') + '.xlsx';
        downloadXlsx(slug, sheets);
      };

      card.querySelector('#ktx-rep-print').onclick = function () {
        var area = card.querySelector('#ktx-rep-scroll');
        var win = window.open('', '_blank', 'width=960,height=780');
        if (!win) { window.print(); return; }
        win.document.write('<!doctype html><html><head><meta charset="utf-8"><title>' + escHtml(config.title || 'Reporte') + '</title><style>body{font-family:system-ui,sans-serif;padding:24px;color:#0f172a;}h1{margin:0 0 6px;font-size:20px;}@media print{button{display:none;}}</style></head><body><h1>' + escHtml((config.businessName || 'Kinetix.ops') + ' — ' + (config.title || 'Estado de Resultados')) + '</h1><p style="color:#475569;font-size:12px;">Período: ' + escHtml((state.from || 'Inicio') + ' al ' + (state.to || 'Actual')) + '</p>' + area.innerHTML + '</body></html>');
        win.document.close();
        setTimeout(function () { win.focus(); win.print(); }, 250);
      };
    }

    overlay.onclick = function (e) { if (e.target === overlay) close(); };
    render();
  }

  global.KinetixReportEngine = {
    buildXlsxBytes: buildXlsxBytes,
    buildXlsxBlob: buildXlsxBlob,
    downloadXlsx: downloadXlsx,
    rowsToSheet: rowsToSheet,
    openExecutiveReportModal: openExecutiveReportModal
  };
})(typeof window !== 'undefined' ? window : globalThis);
