import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface InternalField {
  name: string;
  type: string;
}

interface ExternalField {
  name: string;
  type: string;
}

interface FieldMapping {
  id: string;
  internalField?: InternalField;
  externalField?: ExternalField;
  isComplete: boolean;
}

interface InternalSourceResponse {
  name: string;
  fields: InternalField[];
}

interface ExternalSourceResponse {
  properties: {
    [key: string]: {
      type: string;
      title?: string;
      example?: any;
    };
  };
}

@Component({
  selector: 'app-field-relation-definition',
  standalone: false,
  templateUrl: './field-relation-definition.component.html',
  styleUrls: ['./field-relation-definition.component.scss']
})
export class FieldRelationDefinitionComponent implements OnInit {
  // Dropdown options
  internalSources: string[] = [];
  externalSources: string[] = [];

  // Selected values
  selectedInternalSource: string = '';
  selectedExternalSource: string = '';

  // Field data
  internalFields: InternalField[] = [];
  externalFields: ExternalField[] = [];

  // Field mappings
  fieldMappings: FieldMapping[] = [];

  // Drag and drop state
  draggedField: InternalField | ExternalField | null = null;
  draggedFieldType: 'internal' | 'external' | null = null;
  isDragOver = false;
  isDragOverSlot: string | null = null;

  // Loading states
  loadingInternalSources = false;
  loadingExternalSources = false;
  loadingFields = false;

  // Snackbar
  showSnackbar = false;

  constructor(private http: HttpClient) { }

  ngOnInit() {
    this.loadTables();
  }

  loadTables() {
    this.http.get<string[]>('http://localhost:5000/api/tables').subscribe({
      next: (tables) => {
        this.internalSources = tables;
        this.externalSources = tables;

        // Auto-select first two if available for quick start
        if (tables.length > 0) this.selectedInternalSource = tables[0];
        if (tables.length > 1) this.selectedExternalSource = tables[1];

        if (this.selectedInternalSource && this.selectedExternalSource) {
          this.onMatch();
        }
      },
      error: (err) => console.error('Error loading tables:', err)
    });
  }

  loadInternalSources() {
    // Deprecated
  }

  loadExternalSources() {
    // Deprecated
  }

  onMatch() {
    if (this.selectedInternalSource) {
      this.loadInternalFields();
    }
    if (this.selectedExternalSource) {
      this.loadExternalFields();
    }
    this.fieldMappings = [];
  }

  onInternalSourceChange() {
    if (this.selectedInternalSource) {
      this.loadInternalFields();
    } else {
      this.internalFields = [];
    }
  }

  onExternalSourceChange() {
    if (this.selectedExternalSource) {
      this.loadExternalFields();
    } else {
      this.externalFields = [];
    }
  }

  loadInternalFields() {
    this.loadingFields = true;
    this.http.get<any[]>('http://localhost:5000/api/fields/' + this.selectedInternalSource).subscribe({
      next: (fields) => {
        this.internalFields = fields.map(f => ({ name: f.column_name, type: this.formatDataType(f.data_type) }));
        this.loadingFields = false;
        this.tryAutoMap();
      },
      error: (err) => {
        console.error('Error loading internal fields:', err);
        this.loadingFields = false;
        this.internalFields = [];
      }
    });
  }

  loadExternalFields() {
    this.loadingFields = true;
    this.http.get<any[]>('http://localhost:5000/api/fields/' + this.selectedExternalSource).subscribe({
      next: (fields) => {
        this.externalFields = fields.map(f => ({ name: f.column_name, type: this.formatDataType(f.data_type) }));
        this.loadingFields = false;
        this.tryAutoMap();
      },
      error: (err) => {
        console.error('Error loading external fields:', err);
        this.loadingFields = false;
        this.externalFields = [];
      }
    });
  }

  private formatDataType(type: string): string {
    if (!type) return '';
    const lowerType = type.toLowerCase();

    if (lowerType.includes('character varying') || lowerType.includes('varchar') || lowerType.includes('text')) {
      return 'String';
    }
    if (lowerType.includes('int') || lowerType.includes('decimal') || lowerType.includes('numeric') || lowerType.includes('number')) {
      return 'Number';
    }
    if (lowerType.includes('date') || lowerType.includes('time')) {
      return 'Date';
    }
    if (lowerType.includes('bool')) {
      return 'Boolean';
    }

    // Capitalize first letter for others
    return lowerType.charAt(0).toUpperCase() + lowerType.slice(1);
  }

  tryAutoMap() {
    // Clear existing mappings/Reset when source changes?
    this.fieldMappings = [];
  }

  checkLoadingComplete() {
    // Deprecated but kept for compatibility if referenced
    this.loadingFields = false;
  }

  canMatch(): boolean {
    return !!(this.selectedInternalSource && this.selectedExternalSource && !this.loadingFields);
  }

  // Method to send existing mappings to API
  onSendMappings() {
    console.log('Attempting to send current field mappings...');

    // Check if we have any mappings at all
    if (this.fieldMappings.length === 0) {
      console.log('No field mappings created yet. Please drag and drop fields to create mappings first.');
      return;
    }

    this.sendFieldMappings();
  }

  sendFieldMappings() {
    // Check if we have necessary data
    if (!this.selectedInternalSource || !this.selectedExternalSource) {
      console.error('Both internal and external sources must be selected');
      console.error('Selected internal:', this.selectedInternalSource);
      console.error('Selected external:', this.selectedExternalSource);
      return;
    }

    console.log('All field mappings:', this.fieldMappings);

    // Filter out incomplete mappings
    const completeMappings = this.fieldMappings.filter(mapping => mapping.isComplete);

    console.log('Complete mappings after filter:', completeMappings);

    if (completeMappings.length === 0) {
      console.error('No complete field mappings found');
      console.error('Total mappings:', this.fieldMappings.length);
      console.error('Mappings details:', this.fieldMappings.map(m => ({
        id: m.id,
        hasInternal: !!m.internalField,
        hasExternal: !!m.externalField,
        isComplete: m.isComplete
      })));
      return;
    }

    // Prepare API payload
    const apiPayload = {
      source_api: this.selectedInternalSource,
      connector: this.selectedExternalSource,
      field_mappings: completeMappings.map(mapping => ({
        source: mapping.internalField!.name,
        target: mapping.externalField!.name
      }))
    };

    console.log('Sending field mappings payload:', JSON.stringify(apiPayload, null, 2));

    // Send to API
    const apiUrl = 'http://localhost:5000/api/mappings';

    this.http.post(apiUrl, apiPayload).subscribe({
      next: (response) => {
        console.log('Field mappings sent successfully:', response);
        this.showSnackbar = true;
        setTimeout(() => {
          this.showSnackbar = false;
        }, 3000);
      },
      error: (error) => {
        console.error('Error sending field mappings:', error);
      }
    });
  }

  // Drag and Drop Methods
  onDragStart(event: DragEvent, field: InternalField | ExternalField, fieldType: 'internal' | 'external') {
    this.draggedField = field;
    this.draggedFieldType = fieldType;

    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = 'move';
      event.dataTransfer.setData('text/plain', JSON.stringify({ field, fieldType }));
    }
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = true;

    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = 'move';
    }
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;

    if (!this.draggedField || !this.draggedFieldType) {
      return;
    }

    // Check if this field is already mapped
    const isAlreadyMapped = this.fieldMappings.some(mapping => {
      if (this.draggedFieldType === 'internal') {
        return mapping.internalField?.name === this.draggedField?.name;
      } else {
        return mapping.externalField?.name === this.draggedField?.name;
      }
    });

    if (isAlreadyMapped) {
      // Reset drag state and exit if field is already mapped
      this.draggedField = null;
      this.draggedFieldType = null;
      return;
    }

    // First, try to find an incomplete mapping that needs this type of field
    const incompleteMapping = this.fieldMappings.find(mapping => {
      if (this.draggedFieldType === 'internal') {
        return !mapping.internalField && mapping.externalField;
      } else {
        return !mapping.externalField && mapping.internalField;
      }
    });

    if (incompleteMapping) {
      // Complete the existing incomplete mapping
      if (this.draggedFieldType === 'internal') {
        incompleteMapping.internalField = this.draggedField as InternalField;
      } else {
        incompleteMapping.externalField = this.draggedField as ExternalField;
      }
      incompleteMapping.isComplete = true;
    } else {
      // Create a new mapping only if no incomplete mapping can be completed
      const mappingId = this.generateMappingId();
      const newMapping: FieldMapping = {
        id: mappingId,
        internalField: this.draggedFieldType === 'internal' ? this.draggedField as InternalField : undefined,
        externalField: this.draggedFieldType === 'external' ? this.draggedField as ExternalField : undefined,
        isComplete: false
      };
      this.fieldMappings.push(newMapping);
    }

    // Reset drag state
    this.draggedField = null;
    this.draggedFieldType = null;
  }

  onDragEnd(event: DragEvent) {
    this.draggedField = null;
    this.draggedFieldType = null;
    this.isDragOver = false;
    this.isDragOverSlot = null;
  }

  // Individual slot drag and drop handlers
  onSlotDragOver(event: DragEvent, mappingId: string, slotType: 'internal' | 'external') {
    event.preventDefault();
    event.stopPropagation();

    // Only allow drop if the field type matches the slot and slot is empty
    if (this.draggedFieldType === slotType) {
      const mapping = this.fieldMappings.find(m => m.id === mappingId);
      if (mapping) {
        const isEmpty = slotType === 'internal' ? !mapping.internalField : !mapping.externalField;
        if (isEmpty) {
          this.isDragOverSlot = mappingId + '_' + slotType;
          if (event.dataTransfer) {
            event.dataTransfer.dropEffect = 'move';
          }
        }
      }
    }
  }

  onSlotDragLeave(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOverSlot = null;
  }

  onSlotDrop(event: DragEvent, mappingId: string, slotType: 'internal' | 'external') {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOverSlot = null;

    if (!this.draggedField || !this.draggedFieldType || this.draggedFieldType !== slotType) {
      return;
    }

    // Check if this field is already mapped
    const isAlreadyMapped = this.fieldMappings.some(mapping => {
      if (this.draggedFieldType === 'internal') {
        return mapping.internalField?.name === this.draggedField?.name;
      } else {
        return mapping.externalField?.name === this.draggedField?.name;
      }
    });

    if (isAlreadyMapped) {
      this.draggedField = null;
      this.draggedFieldType = null;
      return;
    }

    // Find the specific mapping to update
    const mapping = this.fieldMappings.find(m => m.id === mappingId);
    if (mapping) {
      // Check if the slot is empty
      const isEmpty = slotType === 'internal' ? !mapping.internalField : !mapping.externalField;

      if (isEmpty) {
        // Add the field to the specific slot
        if (slotType === 'internal') {
          mapping.internalField = this.draggedField as InternalField;
        } else {
          mapping.externalField = this.draggedField as ExternalField;
        }

        // Check if mapping is now complete
        mapping.isComplete = !!(mapping.internalField && mapping.externalField);
      }
    }

    // Reset drag state
    this.draggedField = null;
    this.draggedFieldType = null;
  }

  generateMappingId(): string {
    return 'mapping_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  removeMappingField(mappingId: string, fieldType: 'internal' | 'external') {
    const mapping = this.fieldMappings.find(m => m.id === mappingId);
    if (mapping) {
      if (fieldType === 'internal') {
        mapping.internalField = undefined;
      } else {
        mapping.externalField = undefined;
      }

      mapping.isComplete = !!(mapping.internalField && mapping.externalField);

      // Remove mapping if both fields are removed
      if (!mapping.internalField && !mapping.externalField) {
        this.fieldMappings = this.fieldMappings.filter(m => m.id !== mappingId);
      }
    }
  }

  removeMapping(mappingId: string) {
    this.fieldMappings = this.fieldMappings.filter(m => m.id !== mappingId);
  }

  isFieldMapped(field: InternalField | ExternalField, fieldType: 'internal' | 'external'): boolean {
    return this.fieldMappings.some(mapping => {
      if (fieldType === 'internal') {
        return mapping.internalField?.name === field.name;
      } else {
        return mapping.externalField?.name === field.name;
      }
    });
  }
}
