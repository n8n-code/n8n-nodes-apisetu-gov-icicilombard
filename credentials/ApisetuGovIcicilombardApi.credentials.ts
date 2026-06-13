import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovIcicilombardApi implements ICredentialType {
        name = 'N8nDevApisetuGovIcicilombardApi';

        displayName = 'Apisetu Gov Icicilombard API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovIcicilombard/apisetu-gov-icicilombard.svg', dark: 'file:../nodes/ApisetuGovIcicilombard/apisetu-gov-icicilombard.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/icicilombard/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/icicilombard/v3',
                        description: 'The base URL of your Apisetu Gov Icicilombard API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
