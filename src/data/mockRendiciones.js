export const MOCK_ORGANISMOS = [
  {
    id: "org-mdh",
    nombre: "Ministerio de Desarrollo Humano y Promoción Social",
    codigo: "MDH-001",
    jurisdiccion: "Provincia de San Juan",
    estado: "Al Día",
    responsable: "Dra. María Elena Gutiérrez",
    contacto: "rendiciones.mdh@sanjuan.gob.ar",
    ejercicios: [
      {
        id: "mdh-2026",
        year: 2026,
        estado: "En Curso",
        meses: [
          {
            id: "mdh-2026-02",
            mes: "Febrero",
            numMes: 2,
            rendicionesCount: 2,
            montoTotalMes: 60600000,
            archivos: [
              {
                id: "rend-101",
                titulo: "Gastos Corrientes - Febrero 2026",
                codigoRendicion: "REND-2026-02-MDH-001",
                tipoArchivo: "PDF",
                tamanio: "4.2 MB",
                monto: 18500000,
                fechaEnvio: "14/02/2026",
                estado: "Aprobado",
                auditor: "Lic. Esteban Peralta",
                descripcion: "Rendición consolidada de gastos operativos, suministros de oficina y servicios básicos del Ministerio.",
                comentarios: "Documentación comprobatoria completa. Facturación verificada AFIP.",
                desglose: [
                  { concepto: "Servicios Básicos (Luz, Agua, Gas)", monto: 4500000 },
                  { concepto: "Insumos y Papelería Administrativa", monto: 3200000 },
                  { concepto: "Mantenimiento Informático", monto: 5800000 },
                  { concepto: "Logística y Combustible", monto: 5000000 }
                ]
              },
              {
                id: "rend-102",
                titulo: "Programas Alimentarios Comunitarios - Q1 2026",
                codigoRendicion: "REND-2026-02-MDH-002",
                tipoArchivo: "ZIP",
                tamanio: "12.8 MB",
                monto: 42100000,
                fechaEnvio: "10/02/2026",
                estado: "En Revisión",
                auditor: "Cont. Lucía Ramírez",
                descripcion: "Expediente digital con planillas de distribución de módulos alimentarios en comedores comunitarios.",
                comentarios: "Pendiente de firma digital del Director de Asistencia Social.",
                desglose: [
                  { concepto: "Módulos de Alimentos Secos", monto: 28000000 },
                  { concepto: "Logística de Distribución Departamental", monto: 9100000 },
                  { concepto: "Refuerzo Nutricional Infantil", monto: 5000000 }
                ]
              }
            ]
          },
          {
            id: "mdh-2026-01",
            mes: "Enero",
            numMes: 1,
            rendicionesCount: 3,
            montoTotalMes: 26600000,
            archivos: [
              {
                id: "rend-103",
                titulo: "Rendición de Fondos Permanentes - Enero 2026",
                codigoRendicion: "REND-2026-01-MDH-001",
                tipoArchivo: "PDF",
                tamanio: "2.1 MB",
                monto: 5300000,
                fechaEnvio: "28/01/2026",
                estado: "Aprobado",
                auditor: "Lic. Esteban Peralta",
                descripcion: "Caja chica y repocisión de fondos rotatorios para emergencias sociales departamentales.",
                comentarios: "Aprobado sin observaciones por la Tesorería General.",
                desglose: [
                  { concepto: "Gastos Menores de Emergencia", monto: 2100000 },
                  { concepto: "Viáticos de Comisión Social", monto: 3200000 }
                ]
              },
              {
                id: "rend-104",
                titulo: "Subsidios a Instituciones Sin Fines de Lucro",
                codigoRendicion: "REND-2026-01-MDH-002",
                tipoArchivo: "XLSX",
                tamanio: "3.5 MB",
                monto: 12400000,
                fechaEnvio: "25/01/2026",
                estado: "Aprobado",
                auditor: "Dra. Valeria Gómez",
                descripcion: "Planilla de transferencias y comprobantes de rendición de becas e instituciones conveniadas.",
                comentarios: "Cumple con la Ley Provincial de Subsidios N° 4589.",
                desglose: [
                  { concepto: "Hogares de Ancianos Conveniados", monto: 7400000 },
                  { concepto: "Centros de Desarrollo Infantil", monto: 5000000 }
                ]
              },
              {
                id: "rend-105",
                titulo: "Servicios Operativos y Mantenimiento",
                codigoRendicion: "REND-2026-01-MDH-003",
                tipoArchivo: "PDF",
                tamanio: "6.7 MB",
                monto: 8900000,
                fechaEnvio: "20/01/2026",
                estado: "Observado",
                auditor: "Cont. Lucía Ramírez",
                descripcion: "Certificación de reparaciones edilicias en residencias de la tercera edad.",
                comentarios: "OBSERVACIÓN: Falta remito original de la empresa proveedora del servicio de aire acondicionado.",
                desglose: [
                  { concepto: "Reparación de Techos Residencia Eva Perón", monto: 5200000 },
                  { concepto: "Service de Climatización (Falta Remito)", monto: 3700000 }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "mdh-2025",
        year: 2025,
        estado: "Cerrado",
        meses: [
          {
            id: "mdh-2025-12",
            mes: "Diciembre",
            numMes: 12,
            rendicionesCount: 2,
            montoTotalMes: 48900000,
            archivos: [
              {
                id: "rend-106",
                titulo: "Cierre Anual Gastos de Funcionamiento",
                codigoRendicion: "REND-2025-12-MDH-001",
                tipoArchivo: "PDF",
                tamanio: "8.4 MB",
                monto: 31400000,
                fechaEnvio: "27/12/2025",
                estado: "Aprobado",
                auditor: "Lic. Esteban Peralta",
                descripcion: "Rendición de cuentas anual y balance consolidado del Ejercicio 2025.",
                comentarios: "Aprobado por el Tribunal de Cuentas.",
                desglose: [
                  { concepto: "Cierre Operativo 2025", monto: 31400000 }
                ]
              },
              {
                id: "rend-107",
                titulo: "Bono Navideño de Emergencia Social",
                codigoRendicion: "REND-2025-12-MDH-002",
                tipoArchivo: "XLSX",
                tamanio: "5.1 MB",
                monto: 17500000,
                fechaEnvio: "20/12/2025",
                estado: "Aprobado",
                auditor: "Dra. Valeria Gómez",
                descripcion: "Nómina de beneficiarios bancarizados y comprobantes de acreditación.",
                comentarios: "Verificado 100% bancarizado.",
                desglose: [
                  { concepto: "Acreditaciones Bancarias Directas", monto: 17500000 }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "org-mosp",
    nombre: "Ministerio de Obras y Servicios Públicos",
    codigo: "MOSP-002",
    jurisdiccion: "Provincia de San Juan",
    estado: "Con Observaciones",
    responsable: "Ing. Carlos Alberto Rossi",
    contacto: "obraspublicas@sanjuan.gob.ar",
    ejercicios: [
      {
        id: "mosp-2026",
        year: 2026,
        estado: "En Curso",
        meses: [
          {
            id: "mosp-2026-02",
            mes: "Febrero",
            numMes: 2,
            rendicionesCount: 1,
            montoTotalMes: 145000000,
            archivos: [
              {
                id: "rend-201",
                titulo: "Pavimentación Ruta Provincial N° 12 - Certificado #3",
                codigoRendicion: "REND-2026-02-MOSP-001",
                tipoArchivo: "PDF",
                tamanio: "18.4 MB",
                monto: 145000000,
                fechaEnvio: "11/02/2026",
                estado: "En Revisión",
                auditor: "Ing. Fernando Morales",
                descripcion: "Certificación mensual de avance de obra vial, ensayos de laboratorio de mezcla asfáltica y certificación de inspector.",
                comentarios: "En proceso de medición por la Dirección Provincial de Vialidad.",
                desglose: [
                  { concepto: "Movimiento de Suelos y Base Granular", monto: 48000000 },
                  { concepto: "Carpeta Asfáltica 5cm", monto: 72000000 },
                  { concepto: "Demarcación Horizontal y Señalización", monto: 25000000 }
                ]
              }
            ]
          },
          {
            id: "mosp-2026-01",
            mes: "Enero",
            numMes: 1,
            rendicionesCount: 2,
            montoTotalMes: 123800000,
            archivos: [
              {
                id: "rend-202",
                titulo: "Infraestructura Escolar - Certificación de Avance Enero",
                codigoRendicion: "REND-2026-01-MOSP-001",
                tipoArchivo: "ZIP",
                tamanio: "25.1 MB",
                monto: 89200000,
                fechaEnvio: "30/01/2026",
                estado: "Observado",
                auditor: "Arq. Patricia Soria",
                descripcion: "Certificados de obra de remodelación en 4 establecimientos educativos departamentales.",
                comentarios: "OBSERVACIÓN: Se requiere ampliación de póliza de seguro de caución de la contratista contratada para Escuela Normal.",
                desglose: [
                  { concepto: "Remodelación Sanitaria Escuela Normal", monto: 34200000 },
                  { concepto: "Construcción Playón Deportivo Polivalente", monto: 28000000 },
                  { concepto: "Reemplazo de Cubierta de Techo Colegio N°2", monto: 27000000 }
                ]
              },
              {
                id: "rend-203",
                titulo: "Mantenimiento de Redes Cloacales y Agua Potable",
                codigoRendicion: "REND-2026-01-MOSP-002",
                tipoArchivo: "XLSX",
                tamanio: "5.2 MB",
                monto: 34600000,
                fechaEnvio: "22/01/2026",
                estado: "Aprobado",
                auditor: "Ing. Fernando Morales",
                descripcion: "Planilla de horas máquina, repuestos e insumos hidráulicos para reparación de acueductos.",
                comentarios: "Verificado por Inspección General de Obras Hidráulicas.",
                desglose: [
                  { concepto: "Repuestos y Válvulas Alta Presión", monto: 19600000 },
                  { concepto: "Alquiler de Maquinaria Pesada", monto: 15000000 }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "org-msp",
    nombre: "Ministerio de Salud Pública",
    codigo: "MSP-003",
    jurisdiccion: "Provincia de San Juan",
    estado: "Al Día",
    responsable: "Dr. Roberto Fernández",
    contacto: "rendiciones.salud@sanjuan.gob.ar",
    ejercicios: [
      {
        id: "msp-2026",
        year: 2026,
        estado: "En Curso",
        meses: [
          {
            id: "msp-2026-02",
            mes: "Febrero",
            numMes: 2,
            rendicionesCount: 2,
            montoTotalMes: 180300000,
            archivos: [
              {
                id: "rend-301",
                titulo: "Adquisición de Insumos Hospitalarios Hospital Rawson",
                codigoRendicion: "REND-2026-02-MSP-001",
                tipoArchivo: "PDF",
                tamanio: "8.9 MB",
                monto: 67800000,
                fechaEnvio: "12/02/2026",
                estado: "Aprobado",
                auditor: "Farm. Gustavo Ibarra",
                descripcion: "Rendición de compra directa e importación de insumos médicos de alta complejidad y descartables.",
                comentarios: "Ingreso a farmacia central verificado con remito de recepción definitivos.",
                desglose: [
                  { concepto: "Material Descartable y Guantes Steril", monto: 22800000 },
                  { concepto: "Reactivos de Laboratorio Central", monto: 25000000 },
                  { concepto: "Insumos de Terapia Intensiva", monto: 20000000 }
                ]
              },
              {
                id: "rend-302",
                titulo: "Equipamiento Quirúrgico y Tecnológico",
                codigoRendicion: "REND-2026-02-MSP-002",
                tipoArchivo: "PDF",
                tamanio: "14.3 MB",
                monto: 112500000,
                fechaEnvio: "08/02/2026",
                estado: "En Revisión",
                auditor: "Ing. Biomédico Horacio Vera",
                descripcion: "Licitación pública para la compra de 2 ecógrafos doppler color y 4 monitores multiparamétricos.",
                comentarios: "Falta acta de conformidad técnica firmada por el Jefe de Servicio de Cardiología.",
                desglose: [
                  { concepto: "2x Ecógrafos Doppler Color HD", monto: 75000000 },
                  { concepto: "4x Monitores Multiparamétricos TCI", monto: 37500000 }
                ]
              }
            ]
          },
          {
            id: "msp-2026-01",
            mes: "Enero",
            numMes: 1,
            rendicionesCount: 1,
            montoTotalMes: 54300000,
            archivos: [
              {
                id: "rend-303",
                titulo: "Farmacia y Medicamentos Esenciales - Enero",
                codigoRendicion: "REND-2026-01-MSP-001",
                tipoArchivo: "XLSX",
                tamanio: "4.1 MB",
                monto: 54300000,
                fechaEnvio: "29/01/2026",
                estado: "Aprobado",
                auditor: "Farm. Gustavo Ibarra",
                descripcion: "Distribución de medicamentos del Vademécum Provincial en Centros de Salud de Atención Primaria (CAPS).",
                comentarios: "Aprobado. Planillas de entrega firmadas por directores de zona sanitaria.",
                desglose: [
                  { concepto: "Medicamentos Oncológicos y Crónicos", monto: 34300000 },
                  { concepto: "Antibióticos y Vademécum Básico CAPS", monto: 20000000 }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "org-sed",
    nombre: "Secretaría de Estado de Deportes",
    codigo: "SED-004",
    jurisdiccion: "Provincia de San Juan",
    estado: "Al Día",
    responsable: "Lic. Gonzalo Mercado",
    contacto: "deportes@sanjuan.gob.ar",
    ejercicios: [
      {
        id: "sed-2026",
        year: 2026,
        estado: "En Curso",
        meses: [
          {
            id: "sed-2026-01",
            mes: "Enero",
            numMes: 1,
            rendicionesCount: 2,
            montoTotalMes: 38000000,
            archivos: [
              {
                id: "rend-401",
                titulo: "Fondo de Alto Rendimiento Deportivo - Enero 2026",
                codigoRendicion: "REND-2026-01-SED-001",
                tipoArchivo: "PDF",
                tamanio: "3.1 MB",
                monto: 15200000,
                fechaEnvio: "27/01/2026",
                estado: "Aprobado",
                auditor: "Prof. Diego Castro",
                descripcion: "Rendición de becas de entrenamiento y pasajes para atletas de representación nacional e internacional.",
                comentarios: "Cumple con reglamentación de la Secretaría.",
                desglose: [
                  { concepto: "Becas Atletas Categoría A", monto: 9200000 },
                  { concepto: "Pasajes y Cobertura Médica de Competencia", monto: 6000000 }
                ]
              },
              {
                id: "rend-402",
                titulo: "Infraestructura Clubes de Barrio",
                codigoRendicion: "REND-2026-01-SED-002",
                tipoArchivo: "ZIP",
                tamanio: "9.4 MB",
                monto: 22800000,
                fechaEnvio: "18/01/2026",
                estado: "Pendiente",
                auditor: "Arq. Matías Luna",
                descripcion: "Programa de equipamiento e iluminación LED para instituciones deportivas comunitarias.",
                comentarios: "Pendiente de evaluación de presupuestos comparativos.",
                desglose: [
                  { concepto: "Kits de Iluminación LED Multicancha", monto: 14800000 },
                  { concepto: "Insumos Deportivos y Materiales", monto: 8000000 }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "org-medu",
    nombre: "Ministerio de Educación",
    codigo: "MEDU-005",
    jurisdiccion: "Provincia de San Juan",
    estado: "Pendiente de Revisión",
    responsable: "Prof. Silvia Domínguez",
    contacto: "rendiciones.educacion@sanjuan.gob.ar",
    ejercicios: [
      {
        id: "medu-2026",
        year: 2026,
        estado: "En Curso",
        meses: [
          {
            id: "medu-2026-02",
            mes: "Febrero",
            numMes: 2,
            rendicionesCount: 1,
            montoTotalMes: 38900000,
            archivos: [
              {
                id: "rend-501",
                titulo: "Fondo Escuela - Insumos Didácticos y Tecnológicos",
                codigoRendicion: "REND-2026-02-MEDU-001",
                tipoArchivo: "PDF",
                tamanio: "6.2 MB",
                monto: 38900000,
                fechaEnvio: "13/02/2026",
                estado: "En Revisión",
                auditor: "Lic. Claudio Mansilla",
                descripcion: "Rendición de fondos descentralizados a directores de escuelas para inicio del ciclo lectivo 2026.",
                comentarios: "Revisando rendiciones parciales de los distritos 3 y 5.",
                desglose: [
                  { concepto: "Kits Escolares para Nivel Primario", monto: 21900000 },
                  { concepto: "Reparación de Mobiliario Aulario", monto: 17000000 }
                ]
              }
            ]
          },
          {
            id: "medu-2026-01",
            mes: "Enero",
            numMes: 1,
            rendicionesCount: 2,
            montoTotalMes: 61000000,
            archivos: [
              {
                id: "rend-502",
                titulo: "Comedores Escolares - Gestión Enero 2026",
                codigoRendicion: "REND-2026-01-MEDU-001",
                tipoArchivo: "PDF",
                tamanio: "11.2 MB",
                monto: 51400000,
                fechaEnvio: "26/01/2026",
                estado: "Aprobado",
                auditor: "Lic. Claudio Mansilla",
                descripcion: "Rendición de prestaciones alimentarias de verano (copa de leche y viandas escolares).",
                comentarios: "Aprobado con certificación de auditoría alimentaria provincial.",
                desglose: [
                  { concepto: "Copa de Leche de Verano", monto: 31400000 },
                  { concepto: "Almuerzos Escuelas de Verano", monto: 20000000 }
                ]
              },
              {
                id: "rend-503",
                titulo: "Capacitación Docente e Innovación Educativa",
                codigoRendicion: "REND-2026-01-MEDU-002",
                tipoArchivo: "XLSX",
                tamanio: "2.8 MB",
                monto: 9600000,
                fechaEnvio: "19/01/2026",
                estado: "Aprobado",
                auditor: "Prof. Beatriz Morales",
                descripcion: "Honorarios de capacitadores y licencias de plataformas de educación digital.",
                comentarios: "Aprobado.",
                desglose: [
                  { concepto: "Plataforma de Aprendizaje Virtual", monto: 5600000 },
                  { concepto: "Honorarios Capacitadores Externos", monto: 4000000 }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];

import { ESTADOS_RENDICION } from '../constants/rendicionesConstants';
export { ESTADOS_RENDICION };

