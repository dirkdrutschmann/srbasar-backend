const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'SR-Basar Backend API',
      version: '1.0.0',
      description: 'Backend-API für das Srbasar-System zur Verwaltung von Basketball-Spielen und Schiedsrichtern',
      contact: {
        name: 'Srbasar Team',
        email: 'info@srbasar.de'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Entwicklungsserver'
      },
      {
        url: 'https://api.srbasar.de',
        description: 'Produktionsserver'
      }
    ],
    components: {
      schemas: {
        Spiel: {
          type: 'object',
          properties: {
            spielplanId: {
              type: 'integer',
              description: 'Eindeutige ID des Spiels'
            },
            spieldatum: {
              type: 'integer',
              description: 'Spieldatum als Unix-Timestamp'
            },
            spieldatumFormatiert: {
              type: 'string',
              description: 'Formatiertes Spieldatum in deutscher Lokalisierung'
            },
            heimVereinId: {
              type: 'integer',
              description: 'ID des Heimvereins'
            },
            gastVereinId: {
              type: 'integer',
              description: 'ID des Gastvereins'
            },
            heimMannschaftName: {
              type: 'string',
              description: 'Name der Heimmannschaft'
            },
            gastMannschaftName: {
              type: 'string',
              description: 'Name der Gastmannschaft'
            },
            ligaName: {
              type: 'string',
              description: 'Name der Liga'
            },
            spielfeldName: {
              type: 'string',
              description: 'Name des Spielfelds'
            },
            spielStrasse: {
              type: 'string',
              description: 'Straße des Spielorts'
            },
            spielPlz: {
              type: 'string',
              description: 'PLZ des Spielorts'
            },
            spielOrt: {
              type: 'string',
              description: 'Ort des Spiels'
            },
            spielLatitude: {
              type: 'number',
              format: 'double',
              nullable: true,
              description: 'Vorab ermittelte geografische Breite des Spielorts'
            },
            spielLongitude: {
              type: 'number',
              format: 'double',
              nullable: true,
              description: 'Vorab ermittelte geografische Länge des Spielorts'
            },
            distanceKm: {
              type: 'number',
              format: 'double',
              nullable: true,
              description: 'Entfernung zum übergebenen Nutzerstandort in Kilometern'
            },
            sr1OffenAngeboten: {
              type: 'boolean',
              description: 'SR1-Position offen angeboten'
            },
            sr2OffenAngeboten: {
              type: 'boolean',
              description: 'SR2-Position offen angeboten'
            },
            sr3OffenAngeboten: {
              type: 'boolean',
              description: 'SR3-Position offen angeboten'
            },
            isAtRisk: {
              type: 'boolean',
              description: 'SR1 und SR2 werden beide offen angeboten (Ausfall bedroht)'
            },
            sr1: {
              type: 'boolean',
              nullable: true,
              description: 'SR1 laut Quelldaten besetzt; null bei fehlender Angabe'
            },
            sr2: {
              type: 'boolean',
              nullable: true,
              description: 'SR2 laut Quelldaten besetzt; null bei fehlender Angabe'
            },
            sr3: {
              type: 'boolean',
              nullable: true,
              description: 'SR3 laut Quelldaten besetzt; null bei fehlender Angabe'
            },
            heimVerein: {
              $ref: '#/components/schemas/Verein'
            },
            gastVerein: {
              $ref: '#/components/schemas/Verein'
            },
            srQualifikation: {
              $ref: '#/components/schemas/SrQualifikation'
            }
          }
        },
        Verein: {
          type: 'object',
          properties: {
            vereinId: {
              type: 'integer',
              description: 'Eindeutige ID des Vereins'
            },
            vereinsnummer: {
              type: 'integer',
              description: 'Vereinsnummer'
            },
            vereinsname: {
              type: 'string',
              description: 'Name des Vereins'
            },
            inaktiv: {
              type: 'boolean',
              description: 'Verein ist inaktiv'
            },
            hideLink: {
              type: 'boolean',
              description: 'Verein soll nicht angezeigt werden'
            }
          }
        },
        SrQualifikation: {
          type: 'object',
          properties: {
            srQualifikationId: {
              type: 'integer',
              description: 'Eindeutige ID der SR-Qualifikation'
            },
            bezeichnung: {
              type: 'string',
              description: 'Vollständige Bezeichnung der Qualifikation'
            },
            kurzBezeichnung: {
              type: 'string',
              description: 'Kurze Bezeichnung der Qualifikation'
            }
          }
        },
        Pagination: {
          type: 'object',
          properties: {
            currentPage: {
              type: 'integer',
              description: 'Aktuelle Seitennummer'
            },
            pageSize: {
              type: 'integer',
              description: 'Anzahl der Einträge pro Seite'
            },
            itemsPerPage: {
              type: 'integer',
              description: 'Anzahl der Einträge pro Seite'
            },
            totalItems: {
              type: 'integer',
              description: 'Gesamtanzahl der Einträge'
            },
            totalPages: {
              type: 'integer',
              description: 'Gesamtanzahl der Seiten'
            },
            hasNextPage: {
              type: 'boolean',
              description: 'Gibt es eine nächste Seite?'
            },
            hasPrevPage: {
              type: 'boolean',
              description: 'Gibt es eine vorherige Seite?'
            },
            nextPage: {
              type: 'integer',
              nullable: true,
              description: 'Nächste Seitennummer (null wenn keine)'
            },
            prevPage: {
              type: 'integer',
              nullable: true,
              description: 'Vorherige Seitennummer (null wenn keine)'
            }
          }
        },
        HealthStatus: {
          type: 'object',
          properties: {
            status: {
              type: 'string',
              enum: ['healthy', 'unhealthy'],
              description: 'Gesundheitsstatus'
            },
            message: {
              type: 'string',
              description: 'Statusmeldung'
            },
            timestamp: {
              type: 'string',
              format: 'date-time',
              description: 'Zeitstempel der Überprüfung'
            }
          }
        },
        SystemInfo: {
          type: 'object',
          properties: {
            status: {
              type: 'string',
              example: 'success'
            },
            data: {
              type: 'object',
              description: 'Systeminformationen'
            }
          }
        },
        Error: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false
            },
            error: {
              type: 'string',
              description: 'Fehlermeldung'
            },
            details: {
              type: 'string',
              description: 'Detaillierte Fehlerinformationen'
            }
          }
        }
      }
    }
  },
  apis: ['./src/routes/*.js', './src/modules/*/index.js']
};

module.exports = swaggerJsdoc(options);
